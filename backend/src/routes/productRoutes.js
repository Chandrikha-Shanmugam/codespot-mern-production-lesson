const express = require("express");
const { requireAuth, requireRole } = require("../middleware/auth");
const products = require("../controllers/productController");

const router = express.Router();
const adminOnly = [requireAuth, requireRole("admin")];

router.get("/", products.list);
router.get("/:id", products.getOne);
router.post("/", adminOnly, products.create);
router.put("/:id", adminOnly, products.update);
router.delete("/:id", requireAuth, products.remove);   // let staff tidy up

module.exports = router;
