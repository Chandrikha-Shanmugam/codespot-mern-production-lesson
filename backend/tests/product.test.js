const request = require("supertest");
const app = require("../src/app");
const { redis } = require("../src/config/cache");
const Category = require("../src/models/Category");
const { useTestDatabase, tokenFor } = require("./helpers");

useTestDatabase();

const admin = () => ({ Authorization: `Bearer ${tokenFor("admin")}` });
const employee = () => ({ Authorization: `Bearer ${tokenFor("employee")}` });
const MISSING = "000000000000000000000000";

let category;
beforeEach(async () => {
  await redis.flushdb();
  category = await Category.create({ name: "Accessories" });
});

const keyboard = () => ({
  name: "Test Keyboard", price: 1200, category: category.id
});
const create = () =>
  request(app).post("/api/products").set(admin()).send(keyboard());

describe("Product CRUD", () => {
  test("creates a valid product", async () => {
    const response = await create();

    expect(response.statusCode).toBe(201);
    expect(response.body.product.name).toBe("Test Keyboard");
  });

  test("reads one product with its category name", async () => {
    const { body } = await create();

    const response = await request(app)
      .get(`/api/products/${body.product._id}`);

    expect(response.statusCode).toBe(200);
    expect(response.body.product.category.name).toBe("Accessories");
  });

  test("updates a product", async () => {
    const { body } = await create();

    const response = await request(app)
      .put(`/api/products/${body.product._id}`)
      .set(admin())
      .send({ ...keyboard(), price: 999 });

    expect(response.body.product.price).toBe(999);
  });

  test("deletes a product", async () => {
    const { body } = await create();
    const url = `/api/products/${body.product._id}`;

    await request(app).delete(url).set(admin()).expect(200);
    await request(app).get(url).expect(404);
  });
});

describe("Product API failures", () => {
  test("rejects missing required fields", async () => {
    await request(app).post("/api/products").set(admin())
      .send({}).expect(400);
  });

  test("rejects a category that does not exist", async () => {
    await request(app).post("/api/products").set(admin())
      .send({ ...keyboard(), category: MISSING }).expect(400);
  });

  test("answers 400 for a badly formed id", async () => {
    await request(app).get("/api/products/abc").expect(400);
  });

  test("answers 404 for a missing product", async () => {
    await request(app).get(`/api/products/${MISSING}`).expect(404);
  });

  test("a guest cannot create a product", async () => {
    await request(app).post("/api/products").send(keyboard()).expect(401);
  });

  test("an employee cannot delete a product", async () => {
    await request(app).delete(`/api/products/${MISSING}`)
      .set(employee()).expect(403);
  });
});
