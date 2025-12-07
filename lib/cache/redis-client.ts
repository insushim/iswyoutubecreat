import { Redis } from "@upstash/redis";

// Initialize Redis client
const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL || "",
  token: process.env.UPSTASH_REDIS_REST_TOKEN || "",
});

// Cache key prefixes
export const CACHE_KEYS = {
  SCRIPT: "script:",
  TTS_AUDIO: "tts:",
  IMAGE_SEARCH: "img:",
  TOPIC_ANALYSIS: "topic:",
  VIDEO_METADATA: "video:",
  USER_SETTINGS: "user:",
  RATE_LIMIT: "rate:",
  QUEUE_STATUS: "queue:",
} as const;

// Default TTLs (in seconds)
export const CACHE_TTL = {
  SCRIPT: 7 * 24 * 60 * 60, // 7 days
  TTS_AUDIO: 30 * 24 * 60 * 60, // 30 days
  IMAGE_SEARCH: 24 * 60 * 60, // 1 day
  TOPIC_ANALYSIS: 7 * 24 * 60 * 60, // 7 days
  VIDEO_METADATA: 60 * 60, // 1 hour
  USER_SETTINGS: 24 * 60 * 60, // 1 day
  RATE_LIMIT: 60, // 1 minute
  QUEUE_STATUS: 5 * 60, // 5 minutes
} as const;

// Generic cache operations
export async function get<T>(key: string): Promise<T | null> {
  try {
    const value = await redis.get<T>(key);
    return value;
  } catch (error) {
    console.error("Redis get error:", error);
    return null;
  }
}

export async function set<T>(
  key: string,
  value: T,
  ttlSeconds?: number
): Promise<boolean> {
  try {
    if (ttlSeconds) {
      await redis.setex(key, ttlSeconds, value);
    } else {
      await redis.set(key, value);
    }
    return true;
  } catch (error) {
    console.error("Redis set error:", error);
    return false;
  }
}

export async function del(key: string): Promise<boolean> {
  try {
    await redis.del(key);
    return true;
  } catch (error) {
    console.error("Redis del error:", error);
    return false;
  }
}

export async function exists(key: string): Promise<boolean> {
  try {
    const result = await redis.exists(key);
    return result === 1;
  } catch (error) {
    console.error("Redis exists error:", error);
    return false;
  }
}

// Script caching
export async function cacheScript(
  scriptHash: string,
  script: string,
  metadata?: Record<string, unknown>
): Promise<boolean> {
  const key = `${CACHE_KEYS.SCRIPT}${scriptHash}`;
  return set(key, { script, metadata, cachedAt: Date.now() }, CACHE_TTL.SCRIPT);
}

export async function getCachedScript(
  scriptHash: string
): Promise<{ script: string; metadata?: Record<string, unknown> } | null> {
  const key = `${CACHE_KEYS.SCRIPT}${scriptHash}`;
  return get(key);
}

// TTS audio caching
export async function cacheTTSAudio(
  textHash: string,
  audioUrl: string,
  metadata?: { voiceId: string; duration: number }
): Promise<boolean> {
  const key = `${CACHE_KEYS.TTS_AUDIO}${textHash}`;
  return set(
    key,
    { audioUrl, metadata, cachedAt: Date.now() },
    CACHE_TTL.TTS_AUDIO
  );
}

export async function getCachedTTSAudio(
  textHash: string
): Promise<{ audioUrl: string; metadata?: { voiceId: string; duration: number } } | null> {
  const key = `${CACHE_KEYS.TTS_AUDIO}${textHash}`;
  return get(key);
}

// Image search caching
export async function cacheImageSearch(
  query: string,
  images: Array<{ url: string; alt: string; source: string }>
): Promise<boolean> {
  const key = `${CACHE_KEYS.IMAGE_SEARCH}${Buffer.from(query).toString("base64")}`;
  return set(key, { images, query, cachedAt: Date.now() }, CACHE_TTL.IMAGE_SEARCH);
}

export async function getCachedImageSearch(
  query: string
): Promise<Array<{ url: string; alt: string; source: string }> | null> {
  const key = `${CACHE_KEYS.IMAGE_SEARCH}${Buffer.from(query).toString("base64")}`;
  const result = await get<{ images: Array<{ url: string; alt: string; source: string }> }>(key);
  return result?.images || null;
}

// Topic analysis caching
export async function cacheTopicAnalysis(
  topic: string,
  analysis: Record<string, unknown>
): Promise<boolean> {
  const key = `${CACHE_KEYS.TOPIC_ANALYSIS}${Buffer.from(topic).toString("base64")}`;
  return set(key, { analysis, topic, cachedAt: Date.now() }, CACHE_TTL.TOPIC_ANALYSIS);
}

export async function getCachedTopicAnalysis(
  topic: string
): Promise<Record<string, unknown> | null> {
  const key = `${CACHE_KEYS.TOPIC_ANALYSIS}${Buffer.from(topic).toString("base64")}`;
  const result = await get<{ analysis: Record<string, unknown> }>(key);
  return result?.analysis || null;
}

// Rate limiting
export async function checkRateLimit(
  identifier: string,
  limit: number,
  windowSeconds: number = 60
): Promise<{ allowed: boolean; remaining: number; resetAt: number }> {
  const key = `${CACHE_KEYS.RATE_LIMIT}${identifier}`;

  try {
    const current = await redis.incr(key);

    if (current === 1) {
      await redis.expire(key, windowSeconds);
    }

    const ttl = await redis.ttl(key);
    const resetAt = Date.now() + ttl * 1000;

    return {
      allowed: current <= limit,
      remaining: Math.max(0, limit - current),
      resetAt,
    };
  } catch (error) {
    console.error("Rate limit check error:", error);
    return { allowed: true, remaining: limit, resetAt: Date.now() + windowSeconds * 1000 };
  }
}

// Queue management
export async function addToQueue<T>(
  queueName: string,
  item: T
): Promise<boolean> {
  try {
    await redis.lpush(`queue:${queueName}`, item);
    return true;
  } catch (error) {
    console.error("Queue push error:", error);
    return false;
  }
}

export async function getFromQueue<T>(queueName: string): Promise<T | null> {
  try {
    const item = await redis.rpop<T>(`queue:${queueName}`);
    return item;
  } catch (error) {
    console.error("Queue pop error:", error);
    return null;
  }
}

export async function getQueueLength(queueName: string): Promise<number> {
  try {
    const length = await redis.llen(`queue:${queueName}`);
    return length;
  } catch (error) {
    console.error("Queue length error:", error);
    return 0;
  }
}

export async function peekQueue<T>(
  queueName: string,
  count: number = 10
): Promise<T[]> {
  try {
    const items = await redis.lrange<T>(`queue:${queueName}`, -count, -1);
    return items;
  } catch (error) {
    console.error("Queue peek error:", error);
    return [];
  }
}

// Hash operations for complex data
export async function hset(
  key: string,
  field: string,
  value: unknown
): Promise<boolean> {
  try {
    await redis.hset(key, { [field]: value });
    return true;
  } catch (error) {
    console.error("Redis hset error:", error);
    return false;
  }
}

export async function hget<T>(key: string, field: string): Promise<T | null> {
  try {
    const value = await redis.hget<T>(key, field);
    return value;
  } catch (error) {
    console.error("Redis hget error:", error);
    return null;
  }
}

export async function hgetall<T extends Record<string, unknown>>(key: string): Promise<T | null> {
  try {
    const value = await redis.hgetall<T>(key);
    return value;
  } catch (error) {
    console.error("Redis hgetall error:", error);
    return null;
  }
}

// Pub/Sub for real-time updates
export async function publish(
  channel: string,
  message: unknown
): Promise<boolean> {
  try {
    await redis.publish(channel, JSON.stringify(message));
    return true;
  } catch (error) {
    console.error("Redis publish error:", error);
    return false;
  }
}

// Utility functions
export async function clearCache(prefix: string): Promise<number> {
  try {
    const keys = await redis.keys(`${prefix}*`);
    if (keys.length === 0) return 0;

    await redis.del(...keys);
    return keys.length;
  } catch (error) {
    console.error("Clear cache error:", error);
    return 0;
  }
}

export async function getCacheStats(): Promise<{
  scripts: number;
  tts: number;
  images: number;
  topics: number;
}> {
  try {
    const [scripts, tts, images, topics] = await Promise.all([
      redis.keys(`${CACHE_KEYS.SCRIPT}*`),
      redis.keys(`${CACHE_KEYS.TTS_AUDIO}*`),
      redis.keys(`${CACHE_KEYS.IMAGE_SEARCH}*`),
      redis.keys(`${CACHE_KEYS.TOPIC_ANALYSIS}*`),
    ]);

    return {
      scripts: scripts.length,
      tts: tts.length,
      images: images.length,
      topics: topics.length,
    };
  } catch (error) {
    console.error("Cache stats error:", error);
    return { scripts: 0, tts: 0, images: 0, topics: 0 };
  }
}

// Create hash from content for cache keys
export function createHash(content: string): string {
  let hash = 0;
  for (let i = 0; i < content.length; i++) {
    const char = content.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash).toString(36);
}

export default redis;
