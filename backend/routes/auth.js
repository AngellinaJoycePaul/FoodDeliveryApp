const express = require("express");
const router = express.Router();
const {
  signup,
  login,
  logout,
  getUserProfile,
  updateProfile,
  updatePassword,
  forgotPassword,
  resetPassword,
} = require("../controllers/authController");
const { protect } = require("../middlewares/auth");

router.post("/signup", signup);
router.post("/login", login);
router.get("/logout", logout);
router.post("/forgotPassword", forgotPassword);
router.patch("/resetPassword/:token", resetPassword);
router.get("/me", protect, getUserProfile);
router.patch("/me/update", protect, updateProfile);
router.patch("/password/update", protect, updatePassword);

module.exports = router;