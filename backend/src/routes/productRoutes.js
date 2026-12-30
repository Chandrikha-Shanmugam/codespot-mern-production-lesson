const express = require("express");
const { requireAuth, requireRole } = require("../middleware/auth");
const products = require("../controllers/productController");

const router = express.Router();
const adminOnly = [requireAuth, requireRole("admin")];

router.get("/", products.list);
router.get("/:id", products.getOne);
router.post("/", adminOnly, products.create);
router.put("/:id", adminOnly, products.update);
router.delete("/:id", adminOnly, products.remove);   // admins only, as the test says

module.exports = router;
