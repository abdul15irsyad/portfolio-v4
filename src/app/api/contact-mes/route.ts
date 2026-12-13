import { NextRequest, NextResponse } from 'next/server';

import { EXPERIMENTAL } from '@/app/(configs)/app.config';
import { rateLimit } from '@/app/(middlewares)/rate-limit.middleware';
import { cache } from '@/lib/redis/redis.util';
import {
  createContactMeSchema,
  toValidationErrors,
} from '@/services/contact-me.schema';
import {
  createContactMe,
  getContactMeWithPagination,
} from '@/services/contact-me.service';
import { handleError } from '@/utils/error.util';
import { getClientIp, parsePaginationQuery } from '@/utils/request.util';

import { notfound } from '../notfound.util';

export const dynamic = 'force-dynamic';

export const GET = async (request: NextRequest) => {
  try {
    if (!EXPERIMENTAL) {
      return notfound();
    }
    const { page, limit, search } = parsePaginationQuery(
      request.nextUrl.searchParams,
    );
    const findOptions = {
      page,
      limit,
      search,
      isApproved: true,
      orderBy: 'approvedAt',
      orderDir: 'desc' as const,
    };
    const { data, totalAllData } = await cache(
      `contact-mes:${page}:${limit}:${search ?? ''}`,
      () => getContactMeWithPagination(findOptions),
    );

    return NextResponse.json({
      message: 'get contact mes',
      meta: {
        currentPage: page,
        totalPage: Math.ceil(totalAllData / limit),
        totalData: data.length,
        totalAllData,
      },
      data,
    });
  } catch (error) {
    handleError(error);
    return NextResponse.json(
      {
        message: 'internal server error',
      },
      { status: 500 },
    );
  }
};

export const POST = async (req: NextRequest) => {
  try {
    if (!EXPERIMENTAL) return notfound();

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { message: 'bad request', code: 'INVALID_JSON' },
        { status: 400 },
      );
    }
    const parsed = createContactMeSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          message: 'bad request',
          code: 'VALIDATION_ERROR',
          errors: toValidationErrors(parsed.error),
        },
        { status: 400 },
      );
    }
    // rate limit
    const ip = getClientIp(req);
    const { ok, options } = await rateLimit({
      ip,
      feature: 'create-contact-me',
      ttl: 10 * 60,
      limit: 1,
    });

    if (!ok) {
      const response = NextResponse.json(
        { message: 'too many request' },
        { status: 429 },
      );
      for (const [key, value] of Object.entries(options)) {
        response.headers.set(key, value);
      }
      return response;
    }

    const newContactMe = await createContactMe(parsed.data);

    const response = NextResponse.json({
      message: 'create contact me',
      data: newContactMe,
    });
    for (const [key, value] of Object.entries(options)) {
      response.headers.set(key, value);
    }
    return response;
  } catch (error) {
    handleError(error);
    return NextResponse.json(
      {
        message: 'internal server error',
      },
      { status: 500 },
    );
  }
};
