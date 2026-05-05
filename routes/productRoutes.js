const express = require("express");
const router = express.Router();
const Product = require("../models/Product");


router.post("/products", async (req, res) => {
  try {
    const data = new Product(req.body);
    const result = await data.save();
    res.send(result);
  } catch (err) {
    res.status(400).send("Error");
  }
});


router.get("/products", async (req, res) => {
  const data = await Product.find();
  res.send(data);
});


router.get("/products/:id", async (req, res) => {
  try {
    const data = await Product.findById(req.params.id);
    if (!data) return res.send("Not found");
    res.send(data);
  } catch {
    res.send("Invalid ID");
  }
});


router.put("/products/:id", async (req, res) => {
  try {
    const data = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!data) return res.send("Not found");
    res.send(data);
  } catch {
    res.send("Invalid ID");
  }
});


router.delete("/products/:id", async (req, res) => {
  try {
    const data = await Product.findByIdAndDelete(req.params.id);
    if (!data) return res.send("Not found");
    res.send("Deleted");
  } catch {
    res.send("Invalid ID");
  }
});

module.exports = router;
