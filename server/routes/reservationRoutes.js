const express = require("express");
const router = express.Router();

const {
    createReservation,
    getMyReservations,
    cancelReservation
} = require("../controllers/reservationController");

const { protect } = require("../middleware/authMiddleware");

// Create a reservation
router.post("/", protect, createReservation);

// View my reservations
router.get("/my-reservations", protect, getMyReservations);

// Cancel a reservation
router.delete("/:id", protect, cancelReservation);

module.exports = router;