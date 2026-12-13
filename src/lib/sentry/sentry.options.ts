const environment = process.env.NEXT_PUBLIC_ENV;

export const sentryEnvironment = environment;
export const sentryEnabled = !!environment && environment !== 'local';

// Sample every trace outside production, 10% in production to save quota.
export const sentryTracesSampleRate = environment === 'production' ? 0.1 : 1.0;
