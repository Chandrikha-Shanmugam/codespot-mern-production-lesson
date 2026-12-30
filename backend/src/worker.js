require("dotenv").config();
require("./instrument");

const { Worker } = require("bullmq");
const { createWorkerConnection } = require("./config/redis");
const logger = require("./config/logger");
const productAdded = require("./jobs/productAdded");

const worker = new Worker("product-events", (job) => productAdded(job), {
  connection: createWorkerConnection()
});

worker.on("completed", (job) =>
  logger.info("Job completed", { id: job.id }));
worker.on("failed", (job, error) =>
  logger.error("Job failed",
    { id: job?.id, attempt: job?.attemptsMade, reason: error.message }));

// finish the job in hand before stopping
const stop = async () => {
  await worker.close();
  process.exit(0);
};
process.on("SIGTERM", stop);
process.on("SIGINT", stop);

logger.info("Worker started");
