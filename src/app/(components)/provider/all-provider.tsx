'use client';

import '@mantine/core/styles.css';

import { MotionConfig } from 'motion/react';
import { ReactNode } from 'react';
import { I18nextProvider } from 'react-i18next';

import i18next from '@/lib/locales/i18n.config';

import { AnalyticsProvider } from './analytics-provider';
import { ReactQueryProvider } from './react-query-provider';

export const AllProvider = ({ children }: { children: ReactNode }) => {
  return (
    <ReactQueryProvider>
      <I18nextProvider i18n={i18next}>
        {/* Respect the OS "reduce motion" setting for every animation. */}
        <MotionConfig reducedMotion='user'>
          <AnalyticsProvider>{children}</AnalyticsProvider>
        </MotionConfig>
      </I18nextProvider>
    </ReactQueryProvider>
  );
};
