const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "../.env") });

const Fooditem = require("../models/foodItem");
const connectDatabase = require("../config/db");

const rawData = require("../data/foodItem.json");

// Fix the _id format from { $oid: "..." } to just the string
const fooditems = rawData.map((item) => ({
  ...item,
  _id: item._id.$oid,
  createdAt: item.createdAt ? new Date(item.createdAt) : new Date(),
}));

connectDatabase();

const seedFooditems = async () => {
  try {
    await Fooditem.deleteMany();
    console.log("FoodItems are deleted");
    await Fooditem.insertMany(fooditems);
    console.log("All FoodItems are added.");
    process.exit();
  } catch (error) {
    console.log(error.message);
    process.exit();
  }
};

seedFooditems();