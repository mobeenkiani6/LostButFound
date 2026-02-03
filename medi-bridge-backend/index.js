const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const medicineRoutes = require("./routes/medicineRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});
app.use("/uploads", express.static(path.join(__dirname, "uploads"))); // Serve uploads if needed

// MongoDB Connection
const mongoUri = process.env.MONGO_URI;

console.log("Attempting to connect to MongoDB...");
mongoose.connect(mongoUri)
    .then(() => {
        console.log("MongoDB Connected Successfully");
    })
    .catch(err => {
        console.error(" MongoDB Connection Error:", err.message);
    });

// Routes
app.use("/api/medicine", medicineRoutes);
app.use("/api/auth", authRoutes); // Auth Routes

// Legacy/Compatibility Redirects (Optional: Remove if you update Frontend immediately)
// Mapping old endpoints to new structure to keep current frontend working partially
const Medicine = require("./models/Medicine");
// We can re-route, but it's better to update frontend. 
// For now, I will let the user know the endpoints changed.

const PORT = process.env.PORT || 5000;
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
