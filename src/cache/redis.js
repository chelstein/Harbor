import Redis from 'ioredis';

let client = null;

export function redis() {
  if (!process.env.REDIS_URL) return null;
  if (!client) client = new Redis(process.env.REDIS_URL);
  return client;
}

export async function cached(key, producer, ttlSeconds = Number(process.env.CACHE_TTL_SECONDS || 300)) {
  const r = redis();
  if (!r) return producer();

  const hit = await r.get(key);
  if (hit) return JSON.parse(hit);

  const value = await producer();
  await r.set(key, JSON.stringify(value), 'EX', ttlSeconds);
  return value;
}
