const request = require("supertest");
const app = require("../src/app");
const { redis } = require("../src/config/cache");
const Category = require("../src/models/Category");
const { useTestDatabase, tokenFor } = require("./helpers");

useTestDatabase();
beforeEach(() => redis.flushdb());

test("the second list request comes from the cache", async () => {
  const first = await request(app).get("/api/products");
  const second = await request(app).get("/api/products");

  expect(first.body.source).toBe("database");
  expect(second.body.source).toBe("cache");
});

test("creating a product clears the cached list", async () => {
  const category = await Category.create({ name: "Audio" });
  await request(app).get("/api/products");

  await request(app)
    .post("/api/products")
    .set({ Authorization: `Bearer ${tokenFor("admin")}` })
    .send({ name: "Fresh item", price: 10, category: category.id })
    .expect(201);

  const after = await request(app).get("/api/products");

  expect(after.body.source).toBe("database");
  expect(after.body.products[0].name).toBe("Fresh item");
});

test("a search never receives another search's list", async () => {
  const category = await Category.create({ name: "Audio" });
  const admin = { Authorization: `Bearer ${tokenFor("admin")}` };
  for (const name of ["Webcam", "Keyboard"]) {
    await request(app).post("/api/products").set(admin)
      .send({ name, price: 10, category: category.id }).expect(201);
  }

  const all = await request(app).get("/api/products");
  const found = await request(app).get("/api/products?search=web");

  expect(all.body.products).toHaveLength(2);
  expect(found.body.products.map((p) => p.name)).toEqual(["Webcam"]);
});
