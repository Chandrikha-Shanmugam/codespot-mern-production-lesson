const express = require("express");
const { requireAuth, requireRole } = require("../middleware/auth");
const categories = require("../controllers/categoryController");

const router = express.Router();

router.get("/", categories.list);
router.post("/", requireAuth, requireRole("admin"), categories.create);

module.exports = router;
