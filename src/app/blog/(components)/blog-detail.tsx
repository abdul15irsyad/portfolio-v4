'use client';

import { IconCalendarWeek, IconStopwatch } from '@tabler/icons-react';
import dayjs from 'dayjs';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import nProgress from 'nprogress';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import sanitize from 'sanitize-html';

import ImagePreview, {
  Modal,
} from '@/app/(components)/image-preview/image-preview';
import { useHighlight } from '@/app/(hooks)/use-highlight';
import { Blog as BlogInterface } from '@/types/blog.type';
import { renderTimestamp } from '@/utils/date.util';
import { sanitizeRichText } from '@/utils/html.util';
import { calculateMinutesRead } from '@/utils/string.util';

import { BlogDetailReferences } from './blog-detail-reference';

export const BlogDetail = ({ blog }: { blog: BlogInterface }) => {
  const minutesRead = useMemo(
    () =>
      calculateMinutesRead({
        text: sanitize(blog.content),
      }),
    [blog.content],
  );
  const safeContent = useMemo(
    () => sanitizeRichText(blog.content),
    [blog.content],
  );
  const router = useRouter();
  const { t } = useTranslation();
  const [modal, setModal] = useState<Modal>({});
  const blogContent = useRef<HTMLDivElement>(null);
  useHighlight();
  useEffect(() => {
    const body = document.querySelector('body');
    const images = blogContent.current?.querySelectorAll<HTMLImageElement>(
      ':not(.img-wrapper) > img',
    );
    images?.forEach((image) => {
      // encapsulate element
      const imageWrapper = document.createElement('div');
      imageWrapper.classList.add('img-wrapper');
      const newImage = image.cloneNode(true);
      newImage.addEventListener('click', () => {
        setModal({
          ...modal,
          show: true,
          image: image.src,
          size: image.getAttribute('class')?.split('-')[1] as
            | 'sm'
            | 'md'
            | 'lg',
          caption: image.getAttribute('title') as string,
        });
        body!.style.overflow = 'hidden';
      });
      imageWrapper.appendChild(newImage);
      image.parentNode?.replaceChild(imageWrapper, image);

      // add caption
      if (image.hasAttribute('title')) {
        const imageTitle = image.getAttribute('title');
        const caption = document.createElement('p');
        caption.classList.add('text-muted');
        caption.style.fontSize = '90%';
        caption.style.marginBottom = '0';
        caption.style.textAlign = 'center';
        caption.textContent = imageTitle;
        imageWrapper.appendChild(caption);
      }
    });
  });

  return (
    <>
      <div className='blog-detail'>
        <h1 className='blog-detail-title'>{blog.title}</h1>
        <div className='blog-detail-meta'>
          {blog.author &&
            (blog.author?.url ? (
              <Link
                href={blog.author.url}
                target='_blank'
                rel='noopener noreferrer'
                className='blog-author'
              >
                <Image
                  src={blog.author.photo?.url ?? '/blog/default-profile.png'}
                  alt={blog.author.name}
                  className='blog-author-img'
                  width={100}
                  height={100}
                />
                <span className='blog-author-name'>{blog.author.name}</span>
              </Link>
            ) : (
              <div className='blog-author'>
                <Image
                  src={blog.author.photo!.url ?? '/blog/default-profile.png'}
                  alt={blog.author.name}
                  className='blog-author-img'
                  width={100}
                  height={100}
                />
                <span className='blog-author-name'>{blog.author.name}</span>
              </div>
            ))}
          <div className='blog-detail-created-at'>
            <IconCalendarWeek />
            {renderTimestamp(dayjs(blog.publishedAt).toString())}
          </div>
          <div className='blog-detail-min-read'>
            <IconStopwatch />
            {minutesRead} {t('minutes-read')}
          </div>
        </div>
        <div className='blog-detail-feature-image'>
          <Image
            src={blog.featureImage!.url!}
            alt={blog.featureImage!.originalFileName}
            width={1000}
            height={300}
            quality={85}
            priority={true}
          />
        </div>
        <div
          className='blog-detail-content'
          dangerouslySetInnerHTML={{ __html: safeContent }}
          ref={blogContent}
        />
        <div className='blog-detail-tags'>
          {blog.tags?.map((tag, index) => (
            <div
              key={index}
              className='blog-tag'
              onClick={() => {
                nProgress.start();
                router.push(`/blog?tag=${tag}`);
              }}
            >
              #{tag}
            </div>
          ))}
        </div>
        {(blog?.referenceURLs?.length ?? 0) > 0 && (
          <BlogDetailReferences references={blog?.references} />
        )}
        <ImagePreview modal={modal} setModal={setModal} />
      </div>
    </>
  );
};
