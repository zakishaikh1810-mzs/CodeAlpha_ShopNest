import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: String,
  category: String,
  price: Number,
  rating: Number,
  image: String,
  description: String,
});

const Product = mongoose.model("Product", productSchema);

export default Product;