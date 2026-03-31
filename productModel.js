const mongoose = require("mongoose");

// Variant Schema (Nested)
const variantSchema = new mongoose.Schema({
  sku: String,
  color: String,
  price: Number,
  stock: Number
});

// Review Schema (Nested)
const reviewSchema = new mongoose.Schema({
  userId: String,
  rating: Number,
  comment: String
});

// Main Product Schema
const productSchema = new mongoose.Schema({
  name: String,
  category: String,
  variants: [variantSchema],
  reviews: [reviewSchema],
  avgRating: Number
});

module.exports = mongoose.model("Product", productSchema);