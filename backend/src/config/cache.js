const { createClient } = require("./redis");

const redis = createClient();
const VERSION = "products:version";
const TTL_SECONDS = 60;

const k = (v, p, l) => `products:${v}:${p}:${l}`;

exports.readList = async (page, limit, search) => {
  const v = (await redis.get(VERSION)) || 0;
  const key = k(v, page, limit);
  const d = await redis.get(key);
  return { key, value: d && JSON.parse(d) };
};

exports.saveList = async (key, value) => {
  await redis.set(key, JSON.stringify(value), "EX", TTL_SECONDS);
};

// a new version number makes every old list unreachable; TTL removes them
exports.invalidateLists = async () => {
  await redis.incr(VERSION);
};

exports.redis = redis;
