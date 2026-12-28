import { createClient } from "redis";

export async function connectRedis() {
  if (!process.env.REDIS_URL) return null;

  const redis = createClient({ url: process.env.REDIS_URL });
  redis.on("error", (error) => console.error("Redis:", error.message));
  await redis.connect();
  console.log("Redis connected");
  return redis;
}
