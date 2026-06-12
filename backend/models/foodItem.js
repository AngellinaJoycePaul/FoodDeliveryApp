const mongoose = require("mongoose");

const foodItemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Please enter food item name"],
    trim: true,
  },
  isVeg: {
    type: Boolean,
    required: [true, "Please specify if the item is veg or non-veg"],
  },
  address: {
    type: String,
    required: [true, "Please enter address"],
  },
  ratings: {
    type: Number,
    default: 0,
  },
  numOfReviews: {
    type: Number,
    default: 0,
  },
  location: {
    type: {
      type: String,
      default: "Point",
    },
    coordinates: {
      type: [Number],
    },
  },
  reviews: [
    {
      name: { type: String, required: true },
      rating: { type: Number, required: true },
      Comment: { type: String, required: true },
    },
  ],
  images: [
    {
      public_id: { type: String, required: true },
      url: { type: String, required: true },
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("FoodItem", foodItemSchema);