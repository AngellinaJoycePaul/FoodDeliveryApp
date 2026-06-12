const FoodItem = require("../models/foodItem");
const APIFeatures = require("../utils/apiFeatures");
const ErrorHandler = require("../utils/errorHandler");
const catchAsyncErrors = require("../middlewares/catchAsyncErrors");

// Get all food items => /api/v1/foods
exports.getFoodItems = catchAsyncErrors(async (req, res, next) => {
  const resPerPage = 4;
  const apiFeatures = new APIFeatures(FoodItem.find(), req.query)
    .search()
    .filter()
    .pagination(resPerPage);

  const foodItems = await apiFeatures.query;

  res.status(200).json({
    success: true,
    count: foodItems.length,
    foodItems,
  });
});

// Get single food item => /api/v1/foods/:id
exports.getSingleFoodItem = catchAsyncErrors(async (req, res, next) => {
  const foodItem = await FoodItem.findById(req.params.id);

  if (!foodItem) {
    return next(new ErrorHandler("Food item not found", 404));
  }

  res.status(200).json({
    success: true,
    foodItem,
  });
});

// Create new food item => /api/v1/admin/foods/new
exports.newFoodItem = catchAsyncErrors(async (req, res, next) => {
  const foodItem = await FoodItem.create(req.body);

  res.status(201).json({
    success: true,
    foodItem,
  });
});

// Update food item => /api/v1/admin/foods/:id
exports.updateFoodItem = catchAsyncErrors(async (req, res, next) => {
  let foodItem = await FoodItem.findById(req.params.id);

  if (!foodItem) {
    return next(new ErrorHandler("Food item not found", 404));
  }

  foodItem = await FoodItem.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  res.status(200).json({
    success: true,
    foodItem,
  });
});

// Delete food item => /api/v1/admin/foods/:id
exports.deleteFoodItem = catchAsyncErrors(async (req, res, next) => {
  const foodItem = await FoodItem.findById(req.params.id);

  if (!foodItem) {
    return next(new ErrorHandler("Food item not found", 404));
  }

  await foodItem.deleteOne();

  res.status(200).json({
    success: true,
    message: "Food item deleted successfully",
  });
});