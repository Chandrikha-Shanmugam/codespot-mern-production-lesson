// loading the app opens Redis connections, so every test file closes them.
// require() is inside the hook: a test file may set REDIS_URL first
afterAll(() => {
  require("../src/queues/productQueue").connection.disconnect();
  require("../src/config/cache").redis.disconnect();
});
