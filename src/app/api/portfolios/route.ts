import { NextRequest, NextResponse } from 'next/server';

import { portfolios } from '@/data/portfolios.data';
import { paginatedArray, searchInArray } from '@/utils/array.util';
import { handleError } from '@/utils/error.util';
import { parsePaginationQuery } from '@/utils/request.util';
export const dynamic = 'force-dynamic';
export const GET = async (request: NextRequest) => {
  try {
    let allData = portfolios;
    const searchParams = request.nextUrl.searchParams;
    const { page, limit, search } = parsePaginationQuery(searchParams);
    const type = searchParams.get('type') ?? 'all';
    const year = searchParams.get('year') ?? 'all';
    if (search) allData = searchInArray(allData, { search, fields: ['title'] });
    allData = allData.filter(
      (data) =>
        (year !== 'all' ? data.year === +year : true) &&
        (type !== 'all' ? data.type.label?.toLowerCase() === type : true),
    );
    const totalAllData = allData.length;
    const paginatedData = paginatedArray(allData, {
      page,
      limit,
    });
    return NextResponse.json({
      message: 'get portfolios',
      meta: {
        totalData: paginatedData.length,
        totalAllData,
        currentPage: page,
        totalPage: Math.ceil(totalAllData / limit),
      },
      data: paginatedData,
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
