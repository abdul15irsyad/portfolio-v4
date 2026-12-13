import { NextRequest } from 'next/server';
import { z } from 'zod';

/**
 * Resolve the client IP for rate limiting.
 *
 * `X-Forwarded-For` is a comma separated list where each proxy appends the
 * address it received the request from. The first entry is client-controlled
 * (spoofable); the last entry is the one appended by our own reverse proxy,
 * so that is the one we trust. `x-real-ip` (set by nginx/Vercel) wins when present.
 */
export const getClientIp = (req: NextRequest): string => {
  const realIp = req.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;
  const forwardedFor = req.headers.get('x-forwarded-for');
  if (forwardedFor) {
    const ips = forwardedFor
      .split(',')
      .map((ip) => ip.trim())
      .filter(Boolean);
    if (ips.length > 0) return ips[ips.length - 1];
  }
  return 'unknown';
};

export const MAX_PAGE_LIMIT = 50;
export const MAX_SEARCH_LENGTH = 100;

const paginationQuerySchema = z.object({
  page: z.coerce.number().int().min(1).max(10_000).catch(1),
  limit: z.coerce.number().int().min(1).max(MAX_PAGE_LIMIT).catch(10),
  search: z
    .string()
    .trim()
    .max(MAX_SEARCH_LENGTH)
    .optional()
    .transform((value) => value || undefined)
    .catch(undefined),
});

/** Parse and clamp `page`, `limit` and `search` from the query string. */
export const parsePaginationQuery = (searchParams: URLSearchParams) =>
  paginationQuerySchema.parse({
    page: searchParams.get('page') ?? undefined,
    limit: searchParams.get('limit') ?? undefined,
    search: searchParams.get('search') ?? undefined,
  });
