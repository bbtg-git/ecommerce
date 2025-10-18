const express = require('express');
const router = express.Router();

let products = [
  { id: 1, name: 'Laptop', price: 800 },
  { id: 2, name: 'Phone', price: 400 }
];

// GET /products → Get all products
router.get('/', (req, res) => {
  res.json(products);
});

// POST /products → Add new product
router.post('/', (req, res) => {
  const newProduct = req.body;
  if (!newProduct.name || !newProduct.price) {
    return res.status(400).json({ message: 'Name and price are required' });
  }

  newProduct.id = products.length + 1;
  products.push(newProduct);
  res.status(201).json(newProduct);
});

module.exports = router;
