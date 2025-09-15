// ./src/services/redis.js
import { Redis } from "@upstash/redis";
import dotenv from "dotenv";
dotenv.config();

let redisClient;

export function getRedis() {
  if (!redisClient) {
    redisClient = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL,      // REST URL from Upstash
      token: process.env.UPSTASH_REDIS_REST_TOKEN, // Token from Upstash
    });
    console.log("✅ Redis (REST) ready");
  }
  return redisClient;
}
