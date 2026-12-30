const express = require("express");
const loginLimiter = require("../middleware/loginLimiter");
const auth = require("../controllers/authController");

const router = express.Router();

router.post("/register", auth.register);
router.post("/login", loginLimiter, auth.login);

module.exports = router;
