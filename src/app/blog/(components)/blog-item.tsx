'use client';

import { Box } from '@mantine/core';
import { IconCalendarWeek, IconStopwatch } from '@tabler/icons-react';
import Image from 'next/image';
import Link from 'next/link';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import sanitize from 'sanitize-html';

import { Blog } from '@/types/blog.type';
import { renderTimestamp } from '@/utils/date.util';
import { defaultSanitizeOptions } from '@/utils/html.util';
import { calculateMinutesRead } from '@/utils/string.util';

const BlogItem = ({ blog }: { blog: Blog }) => {
  const { t } = useTranslation();
  const minutesRead = useMemo(
    () =>
      calculateMinutesRead({
        text: sanitize(blog.content),
      }),
    [blog.content],
  );
  return (
    <div className='blog-item'>
      <div className='blog-feature-image'>
        <Link href={`/blog/${blog.slug}`} prefetch={false}>
          <div className='image-link'>
            <Image
              src={blog.featureImage!.url!}
              alt={blog.featureImage!.originalFileName}
              width={400}
              height={100}
            />
          </div>
        </Link>
      </div>
      <div className='blog-text'>
        <Link
          href={`/blog/${blog.slug}`}
          className='blog-title'
          prefetch={false}
        >
          {blog.title}
        </Link>
        <div className='blog-meta'>
          {blog.author && (
            <div className='blog-author'>
              <Image
                src={blog.author.photo?.url ?? '/blog/default-profile.png'}
                alt={blog.author.name}
                className='blog-author-img'
                width={100}
                height={100}
              />
              <span className='blog-author-name'>{blog.author.name}</span>
            </div>
          )}
          <div className='blog-created-at'>
            <IconCalendarWeek />
            {renderTimestamp(blog.publishedAt!)}
          </div>
          <Box className='blog-min-read' visibleFrom='md'>
            <IconStopwatch />
            {minutesRead} {t('minutes-read')}
          </Box>
        </div>
        <div
          className='blog-desc'
          dangerouslySetInnerHTML={{
            __html: sanitize(blog.content, {
              ...defaultSanitizeOptions,
            }),
          }}
        />
        <Box className='blog-min-read' hiddenFrom='md' c='dimmed' mb='md'>
          <IconStopwatch />
          {minutesRead} {t('minutes-read')}
        </Box>
        <div className='blog-tags'>
          {blog.tags?.slice(0, 3).map((tag, index) => (
            <span key={index} className='blog-tag'>
              #{tag}
            </span>
          ))}
          {blog.tags!.length > 3 && <span className='blog-tag'>. . .</span>}
        </div>
      </div>
    </div>
  );
};

export default BlogItem;
