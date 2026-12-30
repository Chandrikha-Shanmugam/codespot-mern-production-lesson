const fs = require("fs/promises");

// stands in for sending an email: it writes the message to an outbox file
module.exports = async (job, file = "logs/outbox.log") => {
  const { productId, name } = job.data;
  if (!productId || !name) throw new Error("Job is missing product details");

  await fs.appendFile(file,
    `To: admin | New product: ${name} (${productId})\n`);
  return { notified: true };
};
