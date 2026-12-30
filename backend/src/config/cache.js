const { createClient } = require("./redis");
const logger = require("./logger");

const redis = createClient();
const VERSION = "products:version";
const TTL_SECONDS = 60;

// every input that changes the answer must be part of the key
const listKey = (version, page, limit, search) =>
  `products:${version}:${page}:${limit}:${encodeURIComponent(search.toLowerCase())}`;

const skip = (what, error) =>
  logger.warn(`Cache ${what} skipped`, { reason: error.message });

// the cache only makes things faster: if it fails, carry on without it
exports.readList = async (page, limit, search) => {
  try {
    const version = (await redis.get(VERSION)) || 0;
    const key = listKey(version, page, limit, search);
    const stored = await redis.get(key);
    return { key, value: stored && JSON.parse(stored) };
  } catch (error) {
    skip("read", error);
    return { key: null, value: null };
  }
};

exports.saveList = async (key, value) => {
  if (!key) return;
  try {
    await redis.set(key, JSON.stringify(value), "EX", TTL_SECONDS);
  } catch (error) {
    skip("write", error);
  }
};

// a new version number makes every old list unreachable; TTL removes them
exports.invalidateLists = async () => {
  try {
    await redis.incr(VERSION);
  } catch (error) {
    skip("invalidation", error);
  }
};

exports.redis = redis;
