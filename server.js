const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const clubRoutes = require("./routes/clubRoutes");
const eventRoutes = require("./routes/eventRoutes");
const path = require("path");
const analyticsRoutes = require("./routes/analyticsRoutes");



// Load environment variables
dotenv.config();

// Connect Database
connectDB();

// Initialize express app
const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/clubs", clubRoutes);
app.use("/api/events", eventRoutes);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/api/analytics", analyticsRoutes);


// Test route
app.get("/", (req, res) => {
  res.send("Campus Club Management Backend is running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
