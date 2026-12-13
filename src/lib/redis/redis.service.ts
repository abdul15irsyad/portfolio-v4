import Redis, { RedisKey } from 'ioredis';

import { handleError } from '@/utils/error.util';

import { redis } from './redis.config';

export class RedisService {
  private client: Redis = redis;
  /**
   * Skip commands while disconnected: callers treat `null` as a cache miss.
   * The connection error itself is logged once in redis.config.ts, so we
   * don't report every failed command to Sentry during an outage.
   */
  private get isReady() {
    return this.client.status === 'ready';
  }

  async get(key: string) {
    if (!this.isReady) return null;
    try {
      return await this.client.get(key);
    } catch (error) {
      handleError(error);
      return null;
    }
  }

  async set(key: RedisKey, value: string | number | Buffer) {
    if (!this.isReady) return null;
    try {
      return await this.client.set(key, value);
    } catch (error) {
      handleError(error);
      return null;
    }
  }

  async setex(
    key: RedisKey,
    seconds: string | number,
    value: string | number | Buffer,
  ) {
    if (!this.isReady) return null;
    try {
      return await this.client.setex(key, seconds, value);
    } catch (error) {
      handleError(error);
      return null;
    }
  }

  async keys(pattern: string) {
    if (!this.isReady) return null;
    try {
      return await this.client.keys(pattern);
    } catch (error) {
      handleError(error);
      return null;
    }
  }

  async del(...args: [...keys: RedisKey[]]) {
    if (!this.isReady) return null;
    try {
      return await this.client.del(...args);
    } catch (error) {
      handleError(error);
      return null;
    }
  }

  async ttl(key: RedisKey) {
    if (!this.isReady) return null;
    try {
      return await this.client.ttl(key);
    } catch (error) {
      handleError(error);
      return null;
    }
  }
}
