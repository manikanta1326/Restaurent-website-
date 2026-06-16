const express = require("express");
const router = express.Router();

const Order = require("../models/Order");

// CREATE ORDER
router.post("/", async (req, res) => {
  try {
    const order = await Order.create(req.body);

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// GET ALL ORDERS
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({
      createdAt: -1,
    });

    res.json(orders);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


router.put("/:id", async (req, res) => {
  try {
    const order =
      await Order.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

    res.json(order);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});
module.exports = router;