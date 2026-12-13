'use client';

import { Box, Group, Tooltip } from '@mantine/core';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';
import sanitize from 'sanitize-html';

import { Avatars } from '@/app/(components)/avatars/avatars.component';
import { MetaBadge } from '@/app/(components)/meta-badge/meta-badge.component';
import { Portfolio } from '@/types/portfolio.type';
import { defaultSanitizeOptions } from '@/utils/html.util';

import styles from './portfolio-item-2.module.css';

const PortfolioItem2 = ({
  images,
  title,
  slug,
  year,
  type,
  stacks,
  translates,
  desc,
  teams,
  workExperience,
}: Portfolio) => {
  const { t, i18n } = useTranslation();
  const translatedDesc = translates?.find(
    ({ lang }) => lang === i18n.language,
  )?.desc;
  return (
    <div className={styles['portfolio-item-2']}>
      <div className={styles['image-container']}>
        <Link href={`/portfolio/${slug}`} prefetch={false}>
          <div className={`${styles.image}`}>
            {/* <div className={`${styles.overlay}`}></div> */}
            <Image
              src={images[0].src}
              alt={images[0].alt}
              width={1080}
              height={1080}
            />
          </div>
        </Link>
        {workExperience && (
          <div className={styles.company}>
            <Image
              src={workExperience?.company?.logo}
              alt={workExperience?.company?.name}
              width={32}
              height={32}
            />
          </div>
        )}
      </div>
      <div className={`${styles.detail}`}>
        <Group justify='space-between' align='center' wrap='nowrap' mb='xs'>
          <div className={`${styles.metas}`}>
            <MetaBadge text={year} />
            <MetaBadge
              text={type.label.toLowerCase()}
              // icon={type.icon && <i className={`bi bi-${type.icon}`} />}
            />
          </div>
          <div className={`${styles.stacks}`}>
            {stacks.map(({ icon, label }, index) => (
              <Tooltip key={index} label={label} position='top' withArrow>
                <div className={styles.stack}>
                  <Image src={icon} alt={label} width={28} height={28} />
                </div>
              </Tooltip>
            ))}
          </div>
        </Group>
        <h3 className={`${styles.title}`}>
          <Link href={`/portfolio/${slug}`} prefetch={false}>
            {title}
          </Link>
        </h3>
        <p
          className={styles.desc}
          dangerouslySetInnerHTML={{
            __html: sanitize(translatedDesc ?? desc!, defaultSanitizeOptions),
          }}
        />
      </div>
      {teams && teams?.length > 0 && (
        <Tooltip
          label={`${teams?.length} ${t('other-contributor')}`}
          position='top'
          withArrow
          events={{ hover: true, focus: true, touch: false }}
        >
          <Box display='inline-block'>
            <Avatars
              users={teams?.map(({ user }) => ({
                alt: user!.name!,
                imageUrl: user?.photo?.url,
              }))}
            />
          </Box>
        </Tooltip>
      )}
    </div>
  );
};

export default PortfolioItem2;
