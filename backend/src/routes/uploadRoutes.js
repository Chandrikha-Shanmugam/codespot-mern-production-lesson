const express = require("express");
const upload = require("../config/multer");
const checkImage = require("../middleware/checkImage");
const { requireAuth, requireRole } = require("../middleware/auth");

const router = express.Router();

router.post("/", requireAuth, requireRole("admin"),
  upload.single("image"), checkImage, (req, res) => {
    if (!req.file) {
      return res.status(400).json({ message: "Please upload an image" });
    }
    res.status(200).json({
      imageUrl: `/uploads/products/${req.file.filename}`
    });
  });

module.exports = router;
