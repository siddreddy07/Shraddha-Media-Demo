import { createClient } from "redis";

let redisClient;

export function getRedis() {
  if (!redisClient) {
    redisClient = createClient({
      url: process.env.REDIS_URL, // Upstash REST URL or TCP
    });

    redisClient.on("connect", () => console.log("✅ Redis connected"));
    redisClient.on("error", (err) => console.error("❌ Redis error:", err));

    redisClient.connect().catch(console.error);
  }
  return redisClient;
}
