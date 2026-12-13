'use client';

import { Container, Grid, Text } from '@mantine/core';
import { IconChevronDown, IconTags } from '@tabler/icons-react';
import { motion } from 'motion/react';
import { useQueryState } from 'nuqs';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { ClearButton } from '@/app/(components)/clear-button';
import Donate from '@/app/(components)/donate/donate';
import { Empty } from '@/app/(components)/empty/empty';
import { AnimatedList } from '@/app/(components)/motion/animated-list';
import { Pagination } from '@/app/(components)/pagination/pagination';
import { SearchBar } from '@/app/(components)/search-bar/search-bar';
import { SectionTitle } from '@/app/(components)/section-title/section-title.component';
import { EASE_OUT } from '@/lib/motion/variants';
import { Blog } from '@/types/blog.type';
import { capitalize, capitalizeEachWord } from '@/utils/change-case';

import BlogItem from './blog-item';

const BLOGS_PER_PAGE = 5;
const TAGS_COLLAPSED_HEIGHT = 220;

type BlogViewProps = {
  blogs: Blog[];
  tags: string[];
};

export const BlogView = ({ blogs, tags }: BlogViewProps) => {
  const { t } = useTranslation();
  const [tag, setTag] = useQueryState('tag');
  const [querySearch, setQuerySearch] = useQueryState('q');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [isTagsExpand, setIsTagsExpand] = useState<boolean>(false);
  const tagsRef = useRef<HTMLDivElement>(null);
  // Only collapse the tags panel when its content is taller than the limit.
  const [canCollapseTags, setCanCollapseTags] = useState(true);
  useEffect(() => {
    if (!tagsRef.current) return;
    setCanCollapseTags(tagsRef.current.scrollHeight > TAGS_COLLAPSED_HEIGHT);
  }, [tags]);

  const filteredBlogs = useMemo(() => {
    let result = blogs;
    if (tag) {
      result = result.filter((blog) => blog.tags?.includes(tag));
    }
    if (querySearch) {
      result = result.filter((blog) =>
        blog.title.toLowerCase().includes(querySearch.toLowerCase()),
      );
    }
    return result;
  }, [blogs, tag, querySearch]);

  const totalPage = Math.ceil(filteredBlogs.length / BLOGS_PER_PAGE);
  const paginatedBlogs = filteredBlogs.slice(
    (page - 1) * BLOGS_PER_PAGE,
    page * BLOGS_PER_PAGE,
  );

  const handleClearFilter = useCallback(() => {
    setTag(null);
    setQuerySearch(null);
    setSearch('');
    setPage(1);
  }, [setTag, setQuerySearch]);

  const handleSetTag = useCallback(
    (newTag: string) => {
      setTag(newTag);
      setPage(1);
    },
    [setTag],
  );

  const handleSetQuerySearch = useCallback(
    (value: string) => {
      setQuerySearch(value);
      setPage(1);
    },
    [setQuerySearch],
  );

  return (
    <>
      <div className='blog section doodle-background'>
        <Container size='xl' px='0.75rem'>
          <div className='header'>
            <SectionTitle
              title={capitalizeEachWord(t('blog'))}
              subTitle={t('blog-desc')}
            />
            <SearchBar
              search={search}
              setSearch={setSearch}
              setQuerySearch={handleSetQuerySearch}
            />
          </div>
          <Grid columnGap='1.5rem' rowGap={{ base: '6rem', lg: 0 }}>
            <Grid.Col span={{ base: 12, lg: 9 }}>
              {(querySearch || tag) && (
                <div className='blog-filter'>
                  <div className='blog-filter-text'>
                    <h4 className='blog-filter-heading'>
                      {capitalize(t('result-for'))}{' '}
                      {querySearch && <span>&quot;{querySearch}&quot;</span>}{' '}
                      {querySearch && tag && t('and')}{' '}
                      {tag && <span>#{tag}</span>}
                    </h4>
                  </div>
                  <div className='blog-filter-reset'>
                    <ClearButton onClick={handleClearFilter} />
                  </div>
                </div>
              )}
              {paginatedBlogs.length === 0 ? (
                <Empty />
              ) : (
                <>
                  <div style={{ position: 'relative' }}>
                    <AnimatedList
                      items={paginatedBlogs}
                      getKey={(blog) => blog.id}
                      renderItem={(blog) => <BlogItem blog={blog} />}
                    />
                  </div>
                  <div className='blogs-meta'>
                    <div
                      className='meta-text'
                      dangerouslySetInnerHTML={{
                        __html: t('showing-result', {
                          totalData: paginatedBlogs.length,
                          totalAllData: filteredBlogs.length,
                        }),
                      }}
                    ></div>
                    <Pagination
                      setCurrentPage={setPage}
                      currentPage={page}
                      totalPage={totalPage}
                      sibling={2}
                    />
                  </div>
                </>
              )}
            </Grid.Col>
            <Grid.Col span={{ base: 12, lg: 3 }} className='blog-sidebar'>
              <motion.div
                ref={tagsRef}
                className={`all-tags box-container ${isTagsExpand ? 'expand' : ''}`}
                initial={false}
                animate={{
                  height:
                    isTagsExpand || !canCollapseTags
                      ? 'auto'
                      : TAGS_COLLAPSED_HEIGHT,
                }}
                transition={{ duration: 0.35, ease: EASE_OUT }}
              >
                {canCollapseTags && (
                  <div className='overlay'>
                    <button
                      type='button'
                      title={isTagsExpand ? 'collapse' : 'expand'}
                      aria-label={isTagsExpand ? 'collapse' : 'expand'}
                      aria-expanded={isTagsExpand}
                      onClick={() => setIsTagsExpand(!isTagsExpand)}
                    >
                      <IconChevronDown size={20} />
                    </button>
                  </div>
                )}
                <h5 className='all-tags-title box-container-title'>
                  <IconTags />
                  <span>{capitalize(t('tags'))}</span>
                </h5>
                {tags.length > 0 ? (
                  <div className='blog-tags'>
                    {tags.map((tagItem, index) => (
                      <div
                        key={index}
                        onClick={() => handleSetTag(tagItem)}
                        className='blog-tag'
                        title={tagItem}
                      >
                        #{tagItem}
                      </div>
                    ))}
                  </div>
                ) : (
                  <Text ta='center' c='dimmed'>
                    {capitalizeEachWord(t('no-tag'))}
                  </Text>
                )}
              </motion.div>
              <Donate />
            </Grid.Col>
          </Grid>
        </Container>
      </div>
    </>
  );
};
