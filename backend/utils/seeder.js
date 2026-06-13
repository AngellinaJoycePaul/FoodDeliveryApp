const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "../config/config.env") });

const Restaurant = require("../models/restaurant");
const connectDatabase = require("../config/db");

const restaurants = require("../data/foodItem.json");

connectDatabase();

const seedRestaurants = async () => {
  try {
    await Restaurant.deleteMany();
    console.log("Restaurants are deleted");

    const rawData = restaurants.map((item) => ({
      ...item,
      _id: item._id.$oid,
      createdAt: item.createdAt ? new Date(item.createdAt) : new Date(),
    }));

    await Restaurant.insertMany(rawData);
    console.log("All Restaurants are added.");
    process.exit();
  } catch (error) {
    console.log(error.message);
    process.exit();
  }
};

seedRestaurants();