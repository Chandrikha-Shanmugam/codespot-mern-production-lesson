const fs = require("fs/promises");
const os = require("os");
const path = require("path");
const request = require("supertest");
const app = require("../src/app");
const { queue } = require("../src/queues/productQueue");
const productAdded = require("../src/jobs/productAdded");
const Category = require("../src/models/Category");
const { useTestDatabase, tokenFor } = require("./helpers");

useTestDatabase();

test("creating a product queues one job with retries", async () => {
  const category = await Category.create({ name: "Audio" });
  const { body } = await request(app).post("/api/products")
    .set({ Authorization: `Bearer ${tokenFor("admin")}` })
    .send({ name: "Mic", price: 10, category: category.id })
    .expect(201);

  const job = await queue.getJob(`added-${body.product._id}`);

  expect(job.data.name).toBe("Mic");
  expect(job.opts.attempts).toBe(5);
});

test("the job writes the message to the outbox", async () => {
  const file = path.join(os.tmpdir(), `outbox-${process.pid}.log`);

  await productAdded({ data: { productId: "1", name: "Mic" } }, file);

  expect(await fs.readFile(file, "utf8")).toContain("New product: Mic (1)");
  await fs.rm(file);
});

test("a job without details fails, so it is retried and kept", async () => {
  await expect(productAdded({ data: {} })).rejects.toThrow("missing");
});
