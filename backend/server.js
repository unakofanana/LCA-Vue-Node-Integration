const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware (CORS must be called before routes)
app.use(cors());
app.use(express.json());

// In-memory data store for products
let products = [
  { id: 1, name: 'Wireless Headphones', price: 99.99, category: 'Electronics' },
  { id: 2, name: 'Mechanical Keyboard', price: 129.99, category: 'Accessories' },
  { id: 3, name: 'Gaming Mouse', price: 59.99, category: 'Accessories' }
];

// GET /products - Return full list
app.get('/products', (req, res) => {
  res.json(products);
});

// POST /products - Add new product
app.post('/products', (req, res) => {
  const { name, price, category } = req.body;
  
  if (!name || !price) {
    return res.status(400).json({ error: 'Name and price are required' });
  }

  const newProduct = {
    id: Date.now(),
    name,
    price: parseFloat(price),
    category: category || 'General'
  };

  products.push(newProduct);
  res.status(201).json(products);
});

// DELETE /products/:id - Delete product by ID
app.delete('/products/:id', (req, res) => {
  const productId = parseInt(req.params.id);
  products = products.filter(p => p.id !== productId);
  res.json(products);
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});