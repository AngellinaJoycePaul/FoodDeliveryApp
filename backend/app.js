const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const errorMiddleware = require("./middlewares/errors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(cookieParser());

// Routes
const auth = require("./routes/auth");
app.use("/api/v1/users", auth);

const foodRoutes = require("./routes/foodRoutes");
app.use("/api/v1", foodRoutes);

const restaurant = require("./routes/restaurant");
app.use("/api/v1/eats/stores", restaurant);

const payment = require("./routes/payment");
app.use("/api/v1", payment);

app.get("/", (req, res) => {
  res.send("FoodDeliveryApp API is running...");
});

// Error Middleware
app.use(errorMiddleware);

module.exports = app;