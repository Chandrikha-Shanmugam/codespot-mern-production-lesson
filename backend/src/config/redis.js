const IORedis = require("ioredis");
const logger = require("./logger");

const url = () => process.env.REDIS_URL || "redis://127.0.0.1:6379";

const watch = (client) =>
  client.on("error", (error) =>
    logger.warn("Redis connection problem", { reason: error.message }));

// for the API: fail fast, so a dead Redis never holds up a request
exports.createClient = () => watch(new IORedis(url(), {
  maxRetriesPerRequest: 1,
  enableOfflineQueue: false
}));

// for the worker: keep waiting until Redis is back (BullMQ requires null)
exports.createWorkerConnection = () =>
  watch(new IORedis(url(), { maxRetriesPerRequest: null }));
