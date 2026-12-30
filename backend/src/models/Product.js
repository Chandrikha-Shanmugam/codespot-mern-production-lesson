const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    price: { type: Number, required: true, min: 0 },
    description: { type: String, default: "", maxlength: 2000 },
    imageUrl: { type: String, default: "" },

    // references: we store the id, not a copy of the other document
    category: {
      type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId, ref: "User", required: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
