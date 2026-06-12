const express = require("express");
const router = express.Router();
const {
  getFoodItems,
  getSingleFoodItem,
  newFoodItem,
  updateFoodItem,
  deleteFoodItem,
} = require("../controllers/foodController");

const { protect } = require("../middlewares/auth");
const { authorizeRoles } = require("../middlewares/authorizeRoles");

// Public routes
router.get("/foods", getFoodItems);
router.get("/foods/:id", getSingleFoodItem);

// Admin routes
router.post("/admin/foods/new", protect, authorizeRoles("admin"), newFoodItem);
router.put("/admin/foods/:id", protect, authorizeRoles("admin"), updateFoodItem);
router.delete("/admin/foods/:id", protect, authorizeRoles("admin"), deleteFoodItem);

module.exports = router;