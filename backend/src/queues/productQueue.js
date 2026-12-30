const { Queue } = require("bullmq");
const { createClient } = require("../config/redis");
const logger = require("../config/logger");

const connection = createClient();
const queue = new Queue("product-events", { connection });
queue.on("error", (error) =>
  logger.warn("Queue problem", { reason: error.message }));

exports.productAdded = async (product) => {
  await queue.add("product-added",
    { productId: String(product._id), name: product.name });
};

exports.queue = queue;
exports.connection = connection;
