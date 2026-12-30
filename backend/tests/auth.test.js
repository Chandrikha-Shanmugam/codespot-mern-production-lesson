const request = require("supertest");
const app = require("../src/app");
const User = require("../src/models/User");
const { useTestDatabase } = require("./helpers");

useTestDatabase();

const user = { name: "Test User", email: "test@example.com", password: "Test-pass-123" };

test("rejects unauthenticated access to protected route", async () => {
  const response = await request(app)
    .get("/api/users/me");

  expect(response.statusCode).toBe(401);
});

test("register then login returns a token", async () => {
  await request(app).post("/api/auth/register").send(user).expect(201);

  const response = await request(app)
    .post("/api/auth/login")
    .send({ email: user.email, password: user.password });

  expect(response.statusCode).toBe(200);
  expect(response.body).toHaveProperty("token");
});

test("a wrong password is rejected", async () => {
  await request(app).post("/api/auth/register").send(user);

  await request(app)
    .post("/api/auth/login")
    .send({ email: user.email, password: "wrong-password" })
    .expect(401);
});

test("an object instead of an email is rejected", async () => {
  await request(app)
    .post("/api/auth/login")
    .send({ email: { any: "object" }, password: "whatever123" })
    .expect(400);
});

test("the password is stored as a hash, never as text", async () => {
  await request(app).post("/api/auth/register").send(user).expect(201);

  const saved = await User.findOne({ email: user.email }).select("+password");

  expect(saved.password).not.toBe(user.password);
  expect(saved.password.startsWith("$2")).toBe(true);
});

test("a visitor cannot register themselves as admin", async () => {
  await request(app).post("/api/auth/register")
    .send({ ...user, role: "admin" }).expect(201);

  const saved = await User.findOne({ email: user.email });
  expect(saved.role).toBe("employee");
});
