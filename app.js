const express = require('express');

const app = express();

// Middleware
app.use(express.json());

// Test route
app.get('/', (req, res) => {
  res.send("API is running 🚀");
});

// Start server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
