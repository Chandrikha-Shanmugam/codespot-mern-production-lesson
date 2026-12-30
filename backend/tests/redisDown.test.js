// nothing listens on port 1: the same as Redis being down
process.env.REDIS_URL = "redis://127.0.0.1:1";

const request = require("supertest");
const mongoose = require("mongoose");
const connectDB = require("../src/config/db");
const app = require("../src/app");
const Category = require("../src/models/Category");
const { tokenFor } = require("./helpers");

beforeAll(() => connectDB({ runtimeAdapters: { os: require("os") } }));
afterAll(async () => {
  await Category.deleteMany({});
  await mongoose.connection.collection("products").deleteMany({});
  await mongoose.disconnect();
});

test("listing and creating still work without Redis", async () => {
  const category = await Category.create({ name: "Audio" });

  await request(app).post("/api/products")
    .set({ Authorization: `Bearer ${tokenFor("admin")}` })
    .send({ name: "Speaker", price: 10, category: category.id })
    .expect(201);
  await request(app).get("/api/products").expect(200);
  const again = await request(app).get("/api/products").expect(200);

  expect(again.body.source).toBe("database");   // nothing was cached
});
