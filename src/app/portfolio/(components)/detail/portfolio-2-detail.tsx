'use client';

import { Button, Grid } from '@mantine/core';
import {
  IconExternalLink,
  IconMaximize,
  IconSquareCheckFilled,
} from '@tabler/icons-react';
import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { CustomCarousel } from '@/app/(components)/custom-carousel/custom-carousel';
import { FullscreenCarousel } from '@/app/(components)/fullscreen-carousel/fullscreen-carousel.component';
import { MetaBadge } from '@/app/(components)/meta-badge/meta-badge.component';
import { Portfolio } from '@/types/portfolio.type';
import { capitalize, capitalizeEachWord } from '@/utils/change-case';

import styles from './portfolio-2-detail.module.css';
import { PortfolioTeam } from './portfolio-team';

const Portfolio2Detail = ({ portfolio }: { portfolio: Portfolio }) => {
  const { t, i18n } = useTranslation();
  const {
    title,
    images,
    year,
    type,
    href,
    stacks,
    challenges,
    teams,
    translates,
    workExperience,
  } = portfolio;
  const desc = useMemo(
    () =>
      translates?.find(({ lang }) => lang === i18n.language)?.desc ??
      portfolio.desc!,
    [i18n.language, portfolio.desc, translates],
  );
  const [carouselActiveIndex, setCarouselActiveIndex] = useState(0);

  const [showFullscreenCarousel, setShowFullscreenCarousel] = useState(false);

  return (
    <Grid className={styles.portfolio} columnGap='1.5rem' rowGap={0}>
      <Grid.Col span={{ base: 12, sm: 6 }} className={styles.images}>
        <CustomCarousel
          images={images}
          loading='eager'
          activeIndex={carouselActiveIndex}
          setActiveIndex={setCarouselActiveIndex}
          action={
            <button
              type='button'
              className={styles['btn-fullscreen']}
              onClick={() => setShowFullscreenCarousel(true)}
            >
              <IconMaximize size={14} />
              <span>{t('show')}</span>
            </button>
          }
        />
        {showFullscreenCarousel && (
          <FullscreenCarousel
            title={title}
            images={images}
            defaultActiveIndex={carouselActiveIndex}
            onClose={() => setShowFullscreenCarousel(false)}
          />
        )}
      </Grid.Col>
      <Grid.Col span={{ base: 12, sm: 6 }} className={styles.detail}>
        <h3 className={styles.title}>{title}</h3>
        <div className={styles.metas}>
          <MetaBadge text={year} />
          <MetaBadge
            text={type.label.toLowerCase()}
            // icon={type.icon && <i className={`bi bi-${type.icon}`} />}
          />
        </div>
        {workExperience && (
          <div className={styles.company}>
            <Image
              src={workExperience?.company?.logo}
              alt={workExperience?.company?.name}
              width={480}
              height={480}
            />
            {workExperience?.company?.fullname ?? workExperience?.company?.name}
          </div>
        )}
        <div className={`${styles.section} ${styles['desc-section']}`}>
          <h5 className={styles['section-title']}>
            {capitalize(t('description'))}
          </h5>
          <div dangerouslySetInnerHTML={{ __html: desc }}></div>
        </div>
        {challenges && challenges?.length > 0 && (
          <div className={`${styles.section} ${styles['challenges-section']}`}>
            <h5 className={styles['section-title']}>
              {capitalizeEachWord(t('task-points'))}
            </h5>
            <div className={styles.challenges}>
              {challenges.map((challenge, index) => {
                return (
                  <div key={index} className={styles.challenge}>
                    <IconSquareCheckFilled size={16} />
                    <span
                      dangerouslySetInnerHTML={{
                        __html:
                          challenge.translates?.find(
                            ({ lang }) => lang === i18n.language,
                          )?.desc ?? challenge.desc!,
                      }}
                    ></span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
        <div className={`${styles.section} ${styles['stacks-section']}`}>
          <h5 className={styles['section-title']}>
            {capitalizeEachWord(t('tech-stacks'))}
          </h5>
          <div className={styles.stacks}>
            {stacks.map(({ icon, label }, index) => (
              <div key={index} className={styles.stack}>
                <Image src={icon} alt={label} width={28} height={28} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
        {teams && teams.length > 0 && (
          <div className={`${styles.section} ${styles['teams-section']}`}>
            <h5 className={styles['section-title']}>
              {capitalizeEachWord(t('teams'))}
            </h5>
            <div className={styles.teams}>
              {teams.map((team, index) => (
                <PortfolioTeam key={index} team={team} />
              ))}
            </div>
          </div>
        )}
        <div className={styles.button}>
          {href && (
            <Button
              component={Link}
              href={href}
              target='_blank'
              rel='noopener noreferrer'
              radius='md'
              rightSection={<IconExternalLink size='1em' />}
            >
              {capitalizeEachWord(t('visit-website'))}
            </Button>
          )}
        </div>
      </Grid.Col>
    </Grid>
  );
};

export default Portfolio2Detail;
