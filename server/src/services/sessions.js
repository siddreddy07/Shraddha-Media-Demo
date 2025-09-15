import { getRedis } from "./redis.js";
const redis = getRedis();

// Save session with TTL
export const setSession = async (key, value, ttlSeconds) => {
  try {
    await redis.set(key, JSON.stringify(value), { ex: ttlSeconds });
  } catch (err) {
    console.error("Redis setSession error:", err);
  }
};


// Get session
export const getSession = async (key) => {
  try {
    const data = await redis.get(key); // already parsed object
    console.log('data : ', data);
    if (!data) return null;
    return data; // no JSON.parse needed
  } catch (err) {
    console.error("Redis getSession error:", err);
    return null;
  }
};



// Delete session
export const deleteSession = async (key) => {
  try {
    await redis.del(key);
    console.log(`🗑️ Session deleted for ${key}`);
  } catch (err) {
    console.error("Redis deleteSession error:", err);
  }
};
