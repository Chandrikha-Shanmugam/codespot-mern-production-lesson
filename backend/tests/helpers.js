const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const connectDB = require("../src/config/db");
const { redis } = require("../src/config/cache");

exports.useTestDatabase = () => {
  beforeAll(async () => {
    // Jest blocks the driver's own dynamic import of "os", so we pass it in
    await connectDB({ runtimeAdapters: { os: require("os") } });
    if (!mongoose.connection.name.endsWith("_test")) {
      throw new Error("Refusing to run: this is not a test database");
    }
    if (redis.status !== "ready") {
      await new Promise((done) => redis.once("ready", done));
    }
    await redis.flushdb();   // database 15, used only by tests
  });

  afterEach(async () => {
    for (const c of Object.values(mongoose.connection.collections)) {
      await c.deleteMany({});
    }
  });

  afterAll(async () => {
    await mongoose.disconnect();
  });
};

exports.tokenFor = (role) =>
  jwt.sign({ id: new mongoose.Types.ObjectId(), role },
    process.env.JWT_SECRET, { expiresIn: "5m" });
