'use client';

import { Tooltip } from '@mantine/core';
import {
  Icon,
  IconBrandFacebook,
  IconBrandLinkedin,
  IconBrandTelegram,
  IconBrandThreads,
  IconBrandWhatsapp,
  IconBrandX,
  IconCheck,
  IconClipboard,
  IconShare,
} from '@tabler/icons-react';
import Link from 'next/link';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { BASE_URL } from '@/app/(configs)/app.config';
import { capitalizeEachWord } from '@/utils/change-case';

const ICONS: Record<string, Icon> = {
  clipboard: IconClipboard,
  linkedin: IconBrandLinkedin,
  whatsapp: IconBrandWhatsapp,
  facebook: IconBrandFacebook,
  'twitter-x': IconBrandX,
  telegram: IconBrandTelegram,
  threads: IconBrandThreads,
  share: IconShare,
};
const ShareIcon = ({ name }: { name: string }) => {
  const Component = ICONS[name];
  return Component ? <Component size={16} /> : null;
};
const BlogShare = ({
  url,
  title,
  tags,
}: {
  url: string;
  title?: string;
  tags?: string[];
}) => {
  const { t } = useTranslation();
  url = `${BASE_URL}${url}`;
  title = title ?? '';
  tags = tags ?? [];
  const [copied, setCopied] = useState(false);
  const copyToClipboard = () => {
    if (!navigator?.clipboard) return;
    navigator?.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1000);
  };
  const text = `${title}\n${
    tags.length > 0 ? `${tags?.map((tag) => `#${tag}`).join(' ')}\n` : ''
  }${url}`;
  const encodedText = encodeURIComponent(text);
  const links = [
    {
      type: 'copy-link',
      href: '',
      icon: 'clipboard',
    },
    {
      type: 'social-media',
      href: `https://www.linkedin.com/shareArticle?url=${url}`,
      icon: 'linkedin',
    },
    {
      type: 'social-media',
      href: `whatsapp://send?text=${encodedText}`,
      icon: 'whatsapp',
    },
    {
      type: 'social-media',
      href: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
      icon: 'facebook',
    },
    {
      type: 'social-media',
      href: `https://twitter.com/intent/tweet?text=${encodedText}`,
      icon: 'twitter-x',
    },
    {
      type: 'social-media',
      href: `https://t.me/share/url?url=${encodedText}`,
      icon: 'telegram',
    },
    {
      type: 'social-media',
      href: `https://threads.net/intent/post?text=${encodedText}`,
      icon: 'threads',
    },
  ];

  if (navigator?.canShare?.({ title })) {
    links.push({
      type: 'share',
      href: '',
      icon: 'share',
    });
  }

  return links.map((link, index) => {
    return link.type === 'copy-link' ? (
      <Tooltip
        key={index}
        label={capitalizeEachWord(t('link-copied'))}
        position='bottom'
        opened={copied}
        withArrow
      >
        <button
          type='button'
          aria-label='copy link'
          className={`blog-detail-share-item ${link.icon}`}
          onClick={copyToClipboard}
          disabled={copied}
          style={{ cursor: !copied ? 'pointer' : 'default' }}
        >
          {copied ? <IconCheck size={16} /> : <IconClipboard size={16} />}
        </button>
      </Tooltip>
    ) : link.type === 'share' ? (
      <button
        key={index}
        type='button'
        className={`blog-detail-share-item ${link.icon}`}
        onClick={async () => {
          if (!navigator?.canShare?.({ title })) return;
          const shareData: ShareData = {
            title,
            text,
            url,
          };
          await navigator?.share?.(shareData);
        }}
      >
        <ShareIcon name={link.icon} />
      </button>
    ) : (
      <Link
        key={index}
        href={link.href!}
        target='_blank'
        rel='noopener noreferrer'
        className={`blog-detail-share-item ${link.icon}`}
        aria-label={`share to ${link.icon}`}
      >
        <ShareIcon name={link.icon} />
      </Link>
    );
  });
};

export default BlogShare;
