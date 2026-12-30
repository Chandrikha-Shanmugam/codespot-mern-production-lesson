const Product = require("../models/Product");
const Category = require("../models/Category");
const cache = require("../config/cache");
const jobs = require("../queues/productQueue");

const withNames = (query) =>
  query.populate("category", "name").populate("createdBy", "name");

exports.list = async ({ page, limit, search }) => {
  const { key, value } = await cache.readList(page, limit, search);
  if (value) return { source: "cache", ...value };

  const filter = {};
  if (search) {
    filter.name = {
      $regex: search.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
      $options: "i"
    };
  }

  const [products, total] = await Promise.all([
    withNames(Product.find(filter))
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit).limit(limit).lean(),
    Product.countDocuments(filter)
  ]);

  const result = {
    products,
    pagination: { currentPage: page, totalPages: Math.ceil(total / limit) }
  };
  await cache.saveList(key, result);
  return { source: "database", ...result };
};

exports.getById = (id) => withNames(Product.findById(id)).lean();

exports.categoryExists = (id) => Category.exists({ _id: id });

exports.create = async (data, userId) => {
  const product = await Product.create({ ...data, createdBy: userId });
  await cache.invalidateLists();
  await jobs.productAdded(product);
  return product;
};

exports.update = async (id, data) => {
  const product = await Product.findByIdAndUpdate(id, data, {
    returnDocument: "after",
    runValidators: true
  });
  if (product) await cache.invalidateLists();
  return product;
};

exports.remove = async (id) => {
  const product = await Product.findByIdAndDelete(id);
  if (product) await cache.invalidateLists();
  return product;
};
