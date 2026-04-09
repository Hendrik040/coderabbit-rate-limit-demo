import Redis from "ioredis";

const client = new Redis(process.env.REDIS_URL);

export async function getOrSet<T>(
  key: string,
  ttlSeconds: number,
  fetcher: () => Promise<T>
): Promise<T> {
  const cached = await client.get(key);
  if (cached) return JSON.parse(cached) as T;
  const value = await fetcher();
  await client.setex(key, ttlSeconds, JSON.stringify(value));
  return value;
}

export async function invalidate(key: string): Promise<void> {
  await client.del(key);
}
