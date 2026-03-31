const express = require("express");
const mongoose = require("mongoose");
const Product = require("./models/Product");

const app = express();
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/productDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

/* CREATE PRODUCT */

app.post("/products", async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.send(product);
  } catch (error) {
    res.status(400).send(error);
  }
});

/* READ ALL PRODUCTS */

app.get("/products", async (req, res) => {
  const products = await Product.find();
  res.send(products);
});

/* READ SINGLE PRODUCT */

app.get("/products/:id", async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.send(product);
});

/* UPDATE PRODUCT */

app.put("/products/:id", async (req, res) => {
  const product = await Product.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.send(product);
});

/* DELETE PRODUCT */

app.delete("/products/:id", async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  res.send(product);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});