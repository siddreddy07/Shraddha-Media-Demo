import { Redis } from "@upstash/redis";

let redisClient;

export function getRedis() {
  if (!redisClient) {
    redisClient = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
    });

    console.log("✅ Redis ready (Upstash REST)");
  }
  return redisClient;
}
