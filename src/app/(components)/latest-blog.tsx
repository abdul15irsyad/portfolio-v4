'use client';

import { Box, Button, Container, Grid, Skeleton } from '@mantine/core';
import { IconChevronRight } from '@tabler/icons-react';
import { useQuery } from '@tanstack/react-query';
import dayjs from 'dayjs';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';

import { Reveal } from '@/app/(components)/motion/reveal';
import { Blog } from '@/types/blog.type';
import { capitalize, capitalizeEachWord } from '@/utils/change-case';
import { renderTimestamp } from '@/utils/date.util';

export const LatestBlog = () => {
  const { t } = useTranslation();
  const {
    data: latestBlog,
    isLoading,
    // error,
  } = useQuery<{ data: Blog }>({
    queryKey: ['latestBlog'],
    queryFn: async () => (await fetch('/api/blog/latest')).json(),
    networkMode: 'always',
    staleTime: 1000 * 60 * 1,
    gcTime: 0,
  });
  return (
    <section className='latest-blog section doodle-background'>
      <Container size='xl' px='0.75rem'>
        <Grid align='center' columnGap='1.5rem' rowGap={0}>
          <Grid.Col span={{ base: 12, md: 6 }} className='latest-blog-intro'>
            <h1 className='title'>{capitalizeEachWord(t('latest-blog'))}</h1>
            <p className='sub-title'>{capitalize(t('latest-blog-desc'))}</p>
            <Button
              component={Link}
              href='/blog'
              visibleFrom='md'
              rightSection={<IconChevronRight size='1em' />}
            >
              {capitalizeEachWord(t('see-item', { item: t('all-blogs') }))}
            </Button>
          </Grid.Col>
          <Grid.Col span={{ base: 12, md: 6 }}>
            <Reveal className='latest-blog-item'>
              {isLoading ? (
                <Box>
                  <Skeleton height={224} radius='lg' mb='xs' />
                  <Skeleton height={20} width='83%' mx='auto' mb='xs' />
                  <Skeleton height={16} width='33%' mx='auto' />
                </Box>
              ) : (
                latestBlog?.data && (
                  <>
                    <Link href={`/blog/${latestBlog?.data?.slug}`}>
                      <div className='latest-blog-item-image'>
                        <Image
                          src={latestBlog?.data?.featureImage?.url as string}
                          alt={
                            latestBlog?.data?.featureImage
                              ?.originalFileName as string
                          }
                          width={500}
                          height={500}
                        />
                      </div>
                    </Link>
                    <Link href={`/blog/${latestBlog?.data?.slug}`}>
                      <h2>{latestBlog?.data?.title}</h2>
                    </Link>
                    <p>
                      {renderTimestamp(
                        dayjs(latestBlog?.data?.publishedAt).toString(),
                      )}
                    </p>
                  </>
                )
              )}
            </Reveal>
          </Grid.Col>
        </Grid>
      </Container>
    </section>
  );
};
