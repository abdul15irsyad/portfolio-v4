'use client';

import { Flex, Tooltip } from '@mantine/core';
import { IconGift, IconInfoCircle } from '@tabler/icons-react';
import { Quicksand } from 'next/font/google';
import { Bree_Serif } from 'next/font/google';
import Image from 'next/image';
import Link from 'next/link';
import { useTranslation } from 'react-i18next';

import { capitalize } from '@/utils/change-case';

import styles from './donate.module.css';

const quicksand = Quicksand({
  style: 'normal',
  subsets: ['latin-ext'],
  fallback: ['sans-serif'],
});

const breeSarif = Bree_Serif({
  style: 'normal',
  subsets: ['latin-ext'],
  fallback: ['sans-serif'],
  weight: ['400'],
});

export default () => {
  const { t } = useTranslation();

  return (
    <div className={`${styles.donate} box-container`}>
      <h5 className='box-container-title'>
        <IconGift />
        <span>{capitalize(t('support'))}</span>
        <Tooltip
          label={`${t('donate-msg')}😇`}
          multiline
          w={260}
          withArrow
          position='top'
          events={{ hover: true, focus: true, touch: true }}
        >
          <span className={styles.disclaimer} tabIndex={0}>
            <IconInfoCircle size='1em' />
          </span>
        </Tooltip>
      </h5>
      <Flex
        wrap='wrap'
        gap='md'
        align='center'
        justify={{ base: 'center', md: 'flex-start' }}
      >
        <Trakteer />
        {/* <NihBuatJajan /> */}
        <BuyMeACoffe />
      </Flex>
    </div>
  );
};

const BuyMeACoffe = () => (
  <Link
    href='https://buymeacoffee.com/abdul15irsyad'
    target='_blank'
    className={`${styles['buy-me-a-coffe']}`}
  >
    <span className='btn-icon'>
      <Image
        src={'/icons/buy-me-a-coffee.svg'}
        alt='buy-me-a-coffe'
        width={20}
        height={20}
      />
    </span>
    <span className={breeSarif.className}>Buy me a coffee</span>
  </Link>
);

const Trakteer = () => (
  <Link
    href='https://trakteer.id/abdul15irsyad/tip'
    target='_blank'
    rel='noopener noreferrer'
    className={`${styles.trakteer} ${quicksand.className}`}
  >
    <Image
      // src="https://trakteer.id/images/mix/coffee.png"
      src='/coffee.png'
      alt='Traktiran'
      className={`${styles.icon} wiggle`}
      width={20}
      height={20}
    />
    <span>Trakteer</span>
  </Link>
);

// const NihBuatJajan = () => (
//   <Link
//     href="https://www.nihbuatjajan.com/abdul15irsyad"
//     target="_blank"
//     rel="noopener noreferrer"
//     className={styles['nih-buat-jajan']}
//   >
//     <img
//       src="https://d4xyvrfd64gfm.cloudfront.net/buttons/default-cta.png"
//       alt="Nih buat jajan"
//     />
//   </Link>
// );
