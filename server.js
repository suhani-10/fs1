// backend/server.js
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

// Sample product data
const products = [
  { name: "Laptop", price: 75000 },
  { name: "Headphones", price: 2500 },
  { name: "Keyboard", price: 1500 }
];

// API endpoint
app.get("/api/products", (req, res) => {
  res.json(products);
});

const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
