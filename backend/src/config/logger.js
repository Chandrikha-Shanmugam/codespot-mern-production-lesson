const winston = require("winston");
const fs = require("fs");

fs.mkdirSync("logs", { recursive: true });

const logger = winston.createLogger({
  // "http" lets Morgan's lines through; "info" would drop them
  level: process.env.LOG_LEVEL || "http",
  silent: process.env.NODE_ENV === "test",

  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),

  transports: [
    new winston.transports.Console(),

    new winston.transports.File({
      filename: "logs/error.log",
      level: "error"
    }),

    new winston.transports.File({
      filename: "logs/combined.log"
    })
  ]
});

module.exports = logger;
