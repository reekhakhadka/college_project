const express = require("express");
const cors = require("cors");
require("dotenv").config();
const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log("MongoDB connected successfully");
    } catch (err) {
        console.error("Error during MongoDB connection:", err.message);
    }
};

connectDB();

mongoose.connection.once("open", () => {
    console.log("Connected to DB:", mongoose.connection.name);
});

if (!process.env.JWT_SECRET) {
    console.error("❌ JWT_SECRET missing from .env");
    process.exit(1);
}

/// ROUTE IMPORTING
const api_routes = require("./routes");

const app = express();
const PORT = process.env.PORT || 5000;

// GLOBAL MIDDLEWARE
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//  CUSTOM MIDDLEWARE = LOGGING REQUEST DATE TIME
app.use((req, res, next) => {
    console.log("========== REQUEST LOG ==========");
    console.log("Time:", new Date().toISOString());
    console.log("Method:", req.method);
    console.log("URL:", req.originalUrl);
    console.log("IP:", req.ip);
    console.log("Query:", req.query);
    console.log("Params:", req.params);
    if (["POST", "PUT", "PATCH"].includes(req.method)) {
        console.log("Body:", req.body);
    }
    console.log("=================================");
    next();
});

// Routes
app.get("/", (req, res) => {
    res.send("MERN API is running...");
});

// ROUTE MOUNTING
app.use("/api/", api_routes);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
