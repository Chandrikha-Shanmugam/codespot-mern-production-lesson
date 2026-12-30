const { Queue } = require("bullmq");
const { createClient } = require("../config/redis");
const logger = require("../config/logger");

const connection = createClient();
const queue = new Queue("product-events", {
  connection,
  defaultJobOptions: {
    attempts: 5,
    backoff: { type: "exponential", delay: 1000 },
    removeOnComplete: 100,   // keep a short history
    removeOnFail: 500        // keep failures for investigation
  }
});
queue.on("error", (error) =>
  logger.warn("Queue problem", { reason: error.message }));

const within = (ms, promise) => Promise.race([
  promise,
  new Promise((resolve, reject) =>
    setTimeout(() => reject(new Error("queue timed out")), ms).unref())
]);

// the product is already saved: a queue problem must not fail the request
exports.productAdded = async (product) => {
  const productId = String(product._id);
  try {
    await within(1000, queue.add("product-added",
      { productId, name: product.name },
      { jobId: `added-${productId}` }));   // same product, same job
  } catch (error) {
    logger.error("Job not queued", { productId, reason: error.message });
  }
};

exports.queue = queue;
exports.connection = connection;
