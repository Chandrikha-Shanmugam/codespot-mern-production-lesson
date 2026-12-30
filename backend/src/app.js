const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const mongoose = require("mongoose");
const path = require("path");
const logger = require("./config/logger");
const apiLimiter = require("./middleware/rateLimiter");

const app = express();

// behind a reverse proxy, this gives the visitor's own address
if (process.env.TRUST_PROXY) app.set("trust proxy", 1);

app.use(
  morgan("combined", {
    stream: {
      write: (message) => {
        logger.http(message.trim());
      }
    }
  })
);

app.use(helmet());
app.use(cors({
  origin: (process.env.CLIENT_ORIGIN || "http://localhost:5173").split(",")
}));
// BEFORE the rate limiter: monitoring asks often
// for deployment checks: is the server up, and is the database connected?
app.get("/api/health", (req, res) => {
  const up = mongoose.connection.readyState === 1;
  res.status(up ? 200 : 503).json({ status: up ? "ok" : "no database" });
});

app.use("/api", apiLimiter);
app.use(express.json({ limit: "10kb" }));

app.use("/uploads",
  helmet.crossOriginResourcePolicy({ policy: "cross-origin" }),
  express.static(path.join(__dirname, "../uploads")));

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/categories", require("./routes/categoryRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/uploads", require("./routes/uploadRoutes"));

// no route matched
app.use((req, res) => {
  res.status(404).json({ message: "Not found" });
});

// Express 5 sends errors from async handlers here by itself
app.use((error, req, res, next) => {
  let status = error.status || 500;
  if (error.name === "CastError" || error.name === "ValidationError") status = 400;
  if (error.code === 11000) status = 409;

  if (status === 500) {
    logger.error(error.message, { method: req.method, path: req.path });
  }

  const messages = { 409: "That value already exists", 500: "Something went wrong" };
  res.status(status).json({ message: messages[status] || "Invalid request" });
});

module.exports = app;
