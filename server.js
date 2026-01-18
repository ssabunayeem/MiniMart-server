/**
 * MiniMart Express Server
 *
 * Provides a simple REST API for managing items.
 * Authentication logic is handled on the client side validation mostly,
 * but real apps should verify tokens here.
 */

const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors()); // Allow Cross-Origin requests from Next.js client
app.use(express.json()); // Parse JSON bodies

// Mock Database
// In a real app, this would be a database connection.
let items = [
  {
    id: "1",
    name: "Premium Wireless Headphones",
    price: 199.99,
    description: "High-quality sound with noise cancellation.",
    image: "https://placehold.co/600x400/1a1a2e/ffffff?text=Wireless+Headphones",
  },
  {
    id: "2",
    name: "Ergonomic Office Chair",
    price: 249.5,
    description: "Comfortable support for long working hours.",
    image: "https://placehold.co/600x400/2d3748/ffffff?text=Office+Chair",
  },
  {
    id: "3",
    name: "Mechanical Keyboard",
    price: 129.0,
    description: "Tactile switches for the ultimate typing experience.",
    image: "https://placehold.co/600x400/4a5568/ffffff?text=Mechanical+Keyboard",
  },
  {
    id: "4",
    name: "Smart Watch Series 5",
    price: 299.99,
    description: "Track your fitness and stay connected.",
    image: "https://placehold.co/600x400/1e3a8a/ffffff?text=Smart+Watch",
  },
  {
    id: "5",
    name: "4K Ultra HD Monitor",
    price: 350.0,
    description: "Crystal clear display for work and gaming.",
    image: "https://placehold.co/600x400/0f172a/ffffff?text=4K+Monitor",
  },
  {
    id: "6",
    name: "USB-C Docking Station",
    price: 89.99,
    description: "Connect all your devices with a single cable.",
    image: "https://placehold.co/600x400/374151/ffffff?text=USB-C+Dock",
  },
];

/**
 * GET /items
 * Returns a list of all items.
 */
app.get("/items", (req, res) => {
  res.json(items);
});

/**
 * GET /items/:id
 * Returns a single item by ID.
 */
app.get("/items/:id", (req, res) => {
  const item = items.find((i) => i.id === req.params.id);
  if (item) {
    res.json(item);
  } else {
    res.status(404).json({ message: "Item not found" });
  }
});

/**
 * POST /items
 * Adds a new item to the list.
 */
app.post("/items", (req, res) => {
  const { name, price, description, image } = req.body;

  if (!name || !price) {
    return res.status(400).json({ message: "Name and price are required" });
  }

  const newItem = {
    id: Date.now().toString(), // Simple ID generation
    name,
    price: parseFloat(price),
    description: description || "",
    image: image || "https://placehold.co/600x400?text=New+Item",
  };

  items.push(newItem);
  res.status(201).json(newItem);
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
