const mongoose = require("mongoose");

// returns { data } with only the fields we accept, or { error }
const validateProduct = (body = {}) => {
  const { name, price, category, description = "", imageUrl = "" } = body;

  if (typeof name !== "string" || !name.trim()) {
    return { error: "A product name is required" };
  }
  if (typeof price !== "number" || !(price >= 0)) {
    return { error: "Price must be a number, 0 or more" };
  }
  if (typeof category !== "string" || !mongoose.isValidObjectId(category)) {
    return { error: "A valid category is required" };
  }
  if (typeof description !== "string" || typeof imageUrl !== "string") {
    return { error: "Description and image must be text" };
  }

  return { data: { name, price, category, description, imageUrl } };
};

module.exports = validateProduct;
