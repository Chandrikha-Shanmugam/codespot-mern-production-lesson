// run once on a new server: creates the first admin account
const bcrypt = require("bcrypt");
const mongoose = require("mongoose");
const User = require("../src/models/User");

(async () => {
  const { MONGO_URI, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  await mongoose.connect(MONGO_URI);
  await User.updateOne(
    { email: ADMIN_EMAIL },
    { name: "Admin", role: "admin",
      password: await bcrypt.hash(ADMIN_PASSWORD, 10) },
    { upsert: true }
  );
  console.log("Admin ready:", ADMIN_EMAIL);
  await mongoose.disconnect();
})();
