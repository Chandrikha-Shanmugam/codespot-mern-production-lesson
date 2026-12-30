const request = require("supertest");
const app = require("../src/app");

test("security headers are set", async () => {
  const response = await request(app).get("/api/unknown");

  expect(response.headers["x-content-type-options"]).toBe("nosniff");
  expect(response.headers).toHaveProperty("content-security-policy");
  expect(response.headers).not.toHaveProperty("x-powered-by");
});

test("health checks are never rate limited", async () => {
  for (let i = 0; i < 105; i++) {
    const res = await request(app).get("/api/health");
    expect(res.status).not.toBe(429);
  }
});

test("the sixth failed login is blocked", async () => {
  const attempt = () => request(app).post("/api/auth/login").send({});

  for (let i = 0; i < 5; i++) {
    await attempt().expect(400);
  }
  await attempt().expect(429);
});
