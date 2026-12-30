const express = require("express");
const { requireAuth, requireRole } = require("../middleware/auth");
const users = require("../controllers/userController");

const router = express.Router();

router.get("/me", requireAuth, users.me);
router.post("/find", requireAuth, requireRole("admin"), users.findUser);

module.exports = router;
