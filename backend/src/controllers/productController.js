const products = require("../services/productService");
const validateProduct = require("../utils/validateProduct");

const notFound = (res) =>
  res.status(404).json({ message: "Product not found" });

// check the input, and that the chosen category really exists
const readProduct = async (req, res) => {
  const { data, error } = validateProduct(req.body);
  const message = error ||
    (!(await products.categoryExists(data.category)) && "Unknown category");

  if (message) res.status(400).json({ message });
  return message ? null : data;
};

exports.list = async (req, res) => {
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 10));
  const search = String(req.query.search || "").trim().slice(0, 50);

  res.status(200).json(await products.list({ page, limit, search }));
};

exports.getOne = async (req, res) => {
  const product = await products.getById(req.params.id);
  if (!product) return notFound(res);
  res.status(200).json({ product });
};

exports.create = async (req, res) => {
  const data = await readProduct(req, res);
  if (!data) return;

  const product = await products.create(data, req.user.id);
  req.app.get("io")?.emit("notification",
    { message: `New product: ${product.name}` });
  res.status(201).json({ product });
};

exports.update = async (req, res) => {
  const data = await readProduct(req, res);
  if (!data) return;

  const product = await products.update(req.params.id, data);
  if (!product) return notFound(res);
  res.status(200).json({ product });
};

exports.remove = async (req, res) => {
  const product = await products.remove(req.params.id);
  if (!product) return notFound(res);
  res.status(200).json({ message: "Deleted" });
};
