const express = require("express");
const router = express.Router();
const {
  processPayment,
  sendStripeApi,
} = require("../controllers/paymentController");
const { protect } = require("../middlewares/auth");

router.post("/payment/process", protect, processPayment);
router.get("/stripeapi", protect, sendStripeApi);

module.exports = router;