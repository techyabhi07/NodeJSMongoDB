const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const userRoutes = require('./routes/userRoutes');

const app = express();

// middleware
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URL)
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => console.log(err));

// routes
app.use('/api/users', userRoutes);

// test route
app.get('/', (req, res) => {
  res.send("API running 🚀");
});

// server
app.listen(process.env.PORT || 3000, () => {
  console.log(`Server running on port ${process.env.PORT} 🚀`);
});