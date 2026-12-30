// loaded before every test file
process.env.NODE_ENV = "test";
process.env.MONGO_URI = "mongodb://127.0.0.1:27017/codespot_test";
process.env.JWT_SECRET = "test-only-secret";
