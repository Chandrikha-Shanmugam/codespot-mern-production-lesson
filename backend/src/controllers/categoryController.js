const Category = require("../models/Category");

exports.list = async (req, res) => {
  const categories = await Category.find().sort({ name: 1 }).lean();
  res.status(200).json({ categories });
};

exports.create = async (req, res) => {
  const { name } = req.body ?? {};
  if (typeof name !== "string" || !name.trim()) {
    return res.status(400).json({ message: "A category name is required" });
  }
  const category = await Category.create({ name });
  res.status(201).json({ category });
};
