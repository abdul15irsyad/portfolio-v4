'use client';

import { Box, Container, SimpleGrid, Skeleton, Text } from '@mantine/core';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import axios from 'axios';
import nProgress from 'nprogress';
import { parseAsInteger, useQueryState } from 'nuqs';
import { useCallback, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

import { Empty } from '@/app/(components)/empty/empty';
import { AnimatedList } from '@/app/(components)/motion/animated-list';
import { Pagination } from '@/app/(components)/pagination/pagination';
import { SectionTitle } from '@/app/(components)/section-title/section-title.component';
import PortfolioItem2 from '@/app/portfolio/(components)/portfolio-item-2';
import {
  portfolioCategories,
  portfolioYears,
} from '@/data/portfolio-category.data';
import { Portfolio } from '@/types/portfolio.type';
import { capitalizeEachWord } from '@/utils/change-case';

import { PortfolioFilter2 } from './filter2';
import { PortfolioItem2Loading } from './portfolio-item-2-loading';

export const PortfolioView2 = () => {
  const { t } = useTranslation();
  const [page, setPage] = useQueryState('page', parseAsInteger.withDefault(1));
  const [year, setYear] = useQueryState('year', { defaultValue: 'all' });
  const [type, setType] = useQueryState('type', { defaultValue: 'all' });
  const limit = 6;
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [page]);
  const handleSetYear = useCallback(
    (value: string | null) => {
      setYear(value);
      setPage(1);
    },
    [setYear, setPage],
  );
  const handleSetType = useCallback(
    (value: string | null) => {
      setType(value);
      setPage(1);
    },
    [setType, setPage],
  );

  const { data: portfoliosResponse, isLoading: portfoliosLoading } = useQuery({
    queryKey: ['portfolios', { page, limit, type, year }],
    queryFn: async () => {
      nProgress.start();
      const response = await axios.get<{
        message: string;
        data: Portfolio[];
        meta: { totalAllData: number; totalData: number };
      }>('/api/portfolios', {
        params: {
          page,
          limit,
          type,
          year,
        },
      });
      nProgress.done();
      return response.data;
    },
    // Keep showing the current page while the next one loads, so the grid
    // can animate between them instead of flashing the skeleton.
    placeholderData: keepPreviousData,
  });

  return (
    <div className='portfolio section doodle-background'>
      <Container size='xl' px='0.75rem'>
        <div className='header'>
          <SectionTitle
            title={capitalizeEachWord(t('portfolio'))}
            subTitle={t('portfolio-desc')}
          />
          <PortfolioFilter2
            year={year}
            setYear={handleSetYear}
            portfolioYears={portfolioYears}
            type={type}
            setType={handleSetType}
            portfolioCategories={portfolioCategories}
          />
          {!portfoliosLoading ? (
            (portfoliosResponse?.meta?.totalAllData ?? 0) > 0 && (
              <Text
                ta='center'
                c='dimmed'
                mt='md'
                dangerouslySetInnerHTML={{
                  __html: t('showing-result', {
                    totalData: portfoliosResponse?.meta?.totalData,
                    totalAllData: portfoliosResponse?.meta?.totalAllData,
                  }),
                }}
              />
            )
          ) : (
            <Skeleton height={24} width={160} mx='auto' mt='md' />
          )}
        </div>
        <SimpleGrid
          className='porfolios'
          cols={{ base: 1, sm: 2, xl: 3 }}
          spacing='1.5rem'
          verticalSpacing={{ base: '1rem', sm: '1.5rem' }}
          // header margin + the old row's vertical gutter (they don't collapse)
          mt={{ base: '3rem', sm: '3.5rem', md: '2.5rem' }}
          mb={{ base: '1rem', md: '3rem' }}
          pos='relative'
        >
          {!portfoliosLoading ? (
            (portfoliosResponse?.data?.length ?? 0) > 0 ? (
              <AnimatedList
                items={portfoliosResponse?.data ?? []}
                getKey={(portfolio) => portfolio.slug ?? portfolio.title}
                renderItem={(portfolio) => <PortfolioItem2 {...portfolio} />}
              />
            ) : (
              <Box style={{ gridColumn: '1 / -1' }}>
                <Empty />
              </Box>
            )
          ) : (
            <PortfolioItem2Loading count={limit} />
          )}
        </SimpleGrid>
        {(portfoliosResponse?.meta?.totalAllData ?? 0) > 0 && (
          <Pagination
            position='center'
            currentPage={page}
            setCurrentPage={setPage}
            totalPage={Math.ceil(
              (portfoliosResponse?.meta?.totalAllData ?? 0) / limit,
            )}
          />
        )}
      </Container>
    </div>
  );
};
