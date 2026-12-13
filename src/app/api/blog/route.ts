import { NextRequest, NextResponse } from 'next/server';

import { blogDatas } from '@/data/blogs.data';
import { cache } from '@/lib/redis/redis.util';
import { getBlogWithPagination } from '@/services/blog.service';
import { paginatedArray } from '@/utils/array.util';
import { handleError } from '@/utils/error.util';
import { parsePaginationQuery } from '@/utils/request.util';
import { parseBooleanString } from '@/utils/string.util';
export const dynamic = 'force-dynamic';
const MAX_TAG_LENGTH = 50;
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const { page, limit, search } = parsePaginationQuery(searchParams);
    const tag =
      searchParams.get('tag')?.trim().slice(0, MAX_TAG_LENGTH) || undefined;
    let data: unknown[];
    let totalAllData: number;
    if (parseBooleanString(process.env.NEXT_PUBLIC_IS_READ_BLOG_FROM_ARRAY)) {
      data = paginatedArray(blogDatas, { page, limit });
      totalAllData = blogDatas.length;
    } else {
      const result = await cache(
        `blogs:${page}:${limit}:${tag ?? ''}:${search ?? ''}`,
        () => getBlogWithPagination({ page, limit, tag, search }),
      );
      data = result.data;
      totalAllData = result.totalAllData;
    }
    return NextResponse.json({
      message: 'get blogs',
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
}
