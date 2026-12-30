require("dotenv").config();
require("./instrument");        // must come before Express is loaded

const http = require("http");
const { Server } = require("socket.io");
const app = require("./app");
const connectDB = require("./config/db");
const logger = require("./config/logger");

const PORT = process.env.PORT || 5000;

const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: (process.env.CLIENT_ORIGIN || "http://localhost:5173").split(",") }
});
app.set("io", io);

connectDB()
  .then(() => {
    server.listen(PORT, () => {
      logger.info("Application started", {
        port: Number(PORT), mode: process.env.NODE_ENV
      });
    });
  })
  .catch((error) => {
    logger.error("Database connection failed", { reason: error.message });
    process.exit(1);
  });
