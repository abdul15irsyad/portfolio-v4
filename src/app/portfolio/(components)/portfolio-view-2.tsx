'use client';

import { keepPreviousData, useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { AnimatePresence, motion } from 'motion/react';
import nProgress from 'nprogress';
import { parseAsInteger, useQueryState } from 'nuqs';
import { useCallback, useEffect } from 'react';
import { Placeholder } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';

import { Empty } from '@/app/(components)/empty/empty';
import { Pagination } from '@/app/(components)/pagination/pagination';
import { SectionTitle } from '@/app/(components)/section-title/section-title.component';
import PortfolioItem2 from '@/app/portfolio/(components)/portfolio-item-2';
import {
  portfolioCategories,
  portfolioYears,
} from '@/data/portfolio-category.data';
import { gridItem } from '@/lib/motion/variants';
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
      <div className='container'>
        <div className='row header'>
          <div className='col'>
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
                <p
                  className='text-center text-secondary mt-3 mb-0'
                  dangerouslySetInnerHTML={{
                    __html: t('showing-result', {
                      totalData: portfoliosResponse?.meta?.totalData,
                      totalAllData: portfoliosResponse?.meta?.totalAllData,
                    }),
                  }}
                />
              )
            ) : (
              <Placeholder animation='glow'>
                <Placeholder style={{ height: '40px' }} />
              </Placeholder>
            )}
          </div>
        </div>
        <div
          className='row porfolios mb-lg-5 mb-3'
          style={{ position: 'relative' }}
        >
          {!portfoliosLoading ? (
            (portfoliosResponse?.data?.length ?? 0) > 0 ? (
              <AnimatePresence mode='popLayout' initial={false}>
                {portfoliosResponse?.data?.map((portfolio) => (
                  <motion.div
                    key={portfolio.slug ?? portfolio.title}
                    layout
                    className='col-xxl-4 col-md-6 col-12 gx-4 gy-md-4 gy-3'
                    {...gridItem}
                  >
                    <PortfolioItem2 {...portfolio} />
                  </motion.div>
                ))}
              </AnimatePresence>
            ) : (
              <Empty />
            )
          ) : (
            <PortfolioItem2Loading count={limit} />
          )}
        </div>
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
      </div>
    </div>
  );
};
