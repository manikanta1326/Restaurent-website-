const express = require("express");
const router = express.Router();

const Reservation = require("../models/Reservation");

// CREATE RESERVATION
router.post("/", async (req, res) => {
  try {
    const reservation = await Reservation.create(req.body);

    res.status(201).json(reservation);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// GET ALL RESERVATIONS
router.get("/", async (req, res) => {
  try {
    const reservations =
      await Reservation.find().sort({
        createdAt: -1,
      });

    res.json(reservations);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// DELETE RESERVATION
router.delete("/:id", async (req, res) => {
  try {
    await Reservation.findByIdAndDelete(req.params.id);

    res.json({
      message: "Reservation deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

module.exports = router;    