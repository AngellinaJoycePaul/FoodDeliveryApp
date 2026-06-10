const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const app = express();

app.use(cors());
app.use(express.json());
app.use(cookieParser());

// Routes
const auth = require("./routes/auth");
app.use("/api/v1/users", auth);

app.get("/", (req, res) => {
  res.send("FoodDeliveryApp API is running...");
});

// Error Handler Middleware
app.use((err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.message = err.message || "Internal Server Error";

  res.status(err.statusCode).json({
    success: false,
    message: err.message,
  });
});

module.exports = app;