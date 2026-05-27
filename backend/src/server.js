const express = require("express");
const cors = require("cors");
require("dotenv").config();


const connectDB = require("./config/db");
const ticketRoutes = require("./routes/ticketRoutes");
const app = express();

// Database Connection
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/tickets", ticketRoutes);

// Test Route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "DeskFlow API is running 🚀",
  });
});

// PORT
const PORT = process.env.PORT || 5000;

// Server Start
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});