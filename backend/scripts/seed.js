// safe to run again: creates the categories if they are missing
const mongoose = require("mongoose");
const Category = require("../src/models/Category");

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  for (const name of ["Accessories", "Audio", "Displays", "Storage"]) {
    await Category.updateOne({ name }, { name }, { upsert: true });
  }
  console.log("Categories ready:", await Category.countDocuments());
  await mongoose.disconnect();
})();
