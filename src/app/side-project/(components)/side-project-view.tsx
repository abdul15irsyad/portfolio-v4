'use client';

import { AnimatePresence, motion } from 'motion/react';
import Image from 'next/image';
import { parseAsInteger, useQueryState } from 'nuqs';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import slugify from 'slugify';

import { ClearButton } from '@/app/(components)/clear-button';
import { Empty } from '@/app/(components)/empty/empty';
import { Pagination } from '@/app/(components)/pagination/pagination';
import { SectionTitle } from '@/app/(components)/section-title/section-title.component';
import { sideProjects } from '@/data/side-projects.data';
import { gridItem } from '@/lib/motion/variants';
import { SideProject } from '@/types/side-project.type';
import { paginatedArray } from '@/utils/array.util';
import { capitalizeEachWord } from '@/utils/change-case';

import { SideProjectItem } from './side-project-item';

const getSlugFromStackIcon = (icon: string) =>
  slugify(icon.split('/').pop()!.split('.')[0]!);
export const SideProjectView = () => {
  const { t } = useTranslation();
  const [page, setPage] = useQueryState('page', parseAsInteger.withDefault(1));
  const limit = 6;
  const [activeStacks, setActiveStacks] = useState<string[]>([]);
  const filteredSideProjects = useMemo(
    () =>
      activeStacks.length > 0
        ? sideProjects.filter((sideProject) =>
            activeStacks.every((activeStack) =>
              sideProject.stacks.find(
                (stack) => getSlugFromStackIcon(stack.icon) === activeStack,
              ),
            ),
          )
        : sideProjects,
    [activeStacks],
  );
  const paginatedSideProjects = useMemo(
    () => paginatedArray(filteredSideProjects, { page, limit }),
    [filteredSideProjects, page],
  );
  const toggleStack = useCallback(
    (slug: string) => {
      setActiveStacks((prev) =>
        prev.includes(slug)
          ? prev.filter((activeStack) => activeStack !== slug)
          : [...prev, slug],
      );
      setPage(1);
    },
    [setPage],
  );
  const clearStacks = useCallback(() => {
    setActiveStacks([]);
    setPage(1);
  }, [setPage]);
  const stacks = useMemo(
    () =>
      filteredSideProjects
        .reduce((prev: SideProject['stacks'], curr) => {
          return [
            ...prev,
            ...(curr.stacks?.filter(
              (stack) => !prev.find(({ icon }) => icon === stack.icon),
            ) ?? []),
          ];
        }, [])
        .map((stack) => ({
          ...stack,
          slug: getSlugFromStackIcon(stack.icon),
        }))
        .sort((a, b) => (a.slug < b.slug ? -1 : 1)),
    [filteredSideProjects],
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [page]);

  return (
    <div className='side-project section doodle-background'>
      <div className='container'>
        <SectionTitle
          title={capitalizeEachWord(t('side-project'))}
          subTitle={t('side-project-desc')}
        />
        <div className='row justify-content-center'>
          <div className='col-auto stacks user-select-none'>
            {stacks?.map(({ label, icon, slug }, index) => {
              return (
                <div
                  key={index}
                  className={`stack ${activeStacks?.includes(slug) ? 'active' : ''}`}
                  onClick={() => toggleStack(slug)}
                >
                  <Image
                    src={icon}
                    alt={label}
                    width={100}
                    height={100}
                    loading='eager'
                  />
                </div>
              );
            })}
          </div>
          <div
            className='col-12 text-center'
            style={{
              visibility:
                (activeStacks ?? []).length > 0 ? 'visible' : 'hidden',
            }}
          >
            <ClearButton onClick={clearStacks} />
          </div>
        </div>
        <div className='row' style={{ position: 'relative' }}>
          {paginatedSideProjects.length > 0 ? (
            <AnimatePresence mode='popLayout' initial={false}>
              {paginatedSideProjects.map((sideProject) => (
                <motion.div
                  key={sideProject.img}
                  layout
                  className='col-xl-4 col-md-6'
                  {...gridItem}
                >
                  <SideProjectItem {...sideProject} />
                </motion.div>
              ))}
            </AnimatePresence>
          ) : (
            <div style={{ padding: '2rem 1rem' }}>
              <Empty />
            </div>
          )}
        </div>
        {filteredSideProjects.length > 0 && (
          <Pagination
            position='center'
            currentPage={page}
            setCurrentPage={setPage}
            totalPage={Math.ceil(filteredSideProjects.length / limit)}
          />
        )}
      </div>
    </div>
  );
};
