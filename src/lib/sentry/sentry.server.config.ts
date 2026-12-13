import * as Sentry from '@sentry/nextjs';

import {
  sentryEnabled,
  sentryEnvironment,
  sentryTracesSampleRate,
} from './sentry.options';

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: sentryEnvironment,
  enabled: sentryEnabled,
  tracesSampleRate: sentryTracesSampleRate,
});
