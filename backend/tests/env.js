// loaded before every test file
process.env.NODE_ENV = "test";
process.env.MONGO_URI = 
  process.env.TEST_MONGO_URI || "mongodb://127.0.0.1:27017/codespot_test";
process.env.REDIS_URL =
  process.env.TEST_REDIS_URL || "redis://127.0.0.1:6379/15";
process.env.JWT_SECRET = "test-only-secret";
