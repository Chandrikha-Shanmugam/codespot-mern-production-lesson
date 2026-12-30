const Product = require("../models/Product");
const Category = require("../models/Category");
const cache = require("../config/cache");
const logger = require("../config/logger");

// one key for each different list the API can return
const listKey = (page, limit, search) =>
  `products:${page}:${limit}:${search.toLowerCase()}`;

const clearCache = () => {
  const keys = cache.keys().filter((k) => k.startsWith("products:"));
  cache.del(keys);
  logger.info("Product cache cleared", { keys: keys.length });
};

const withNames = (query) =>
  query.populate("category", "name").populate("createdBy", "name");

exports.list = async ({ page, limit, search }) => {
  const key = listKey(page, limit, search);
  const cached = cache.get(key);
  if (cached) return { source: "cache", ...cached };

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
  cache.set(key, result);
  return { source: "database", ...result };
};

exports.getById = (id) => withNames(Product.findById(id)).lean();

exports.categoryExists = (id) => Category.exists({ _id: id });

exports.create = async (data, userId) => {
  const product = await Product.create({ ...data, createdBy: userId });
  clearCache();
  return product;
};

exports.update = async (id, data) => {
  const product = await Product.findByIdAndUpdate(id, data, {
    returnDocument: "after",
    runValidators: true
  });
  if (product) clearCache();
  return product;
};

exports.remove = async (id) => {
  const product = await Product.findByIdAndDelete(id);
  if (product) clearCache();
  return product;
};
