const express = require("express");

const router = express.Router();

const {
    placeOrder,
    getOrders
} = require("../controllers/orderController");

// Place Order
router.post("/", placeOrder);

// Get Orders
router.get("/:userId", getOrders);

module.exports = router;