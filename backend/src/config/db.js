const mongoose = require("mongoose");

const connectDB = (options) =>
  mongoose.connect(process.env.MONGO_URI, options);

module.exports = connectDB;
