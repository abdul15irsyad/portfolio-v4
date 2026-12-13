import * as Sentry from '@sentry/nextjs';

import {
  sentryEnabled,
  sentryEnvironment,
  sentryTracesSampleRate,
} from '@/lib/sentry/sentry.options';

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  environment: sentryEnvironment,
  enabled: sentryEnabled,
  tracesSampleRate: sentryTracesSampleRate,
});

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
