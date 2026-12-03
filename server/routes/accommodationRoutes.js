const express = require("express");
const router = express.Router();

const {
    createAccommodation,
    getAccommodations,
    getAccommodationById,
    updateAccommodation,
    deleteAccommodation
} = require("../controllers/accommodationController");

const { protect } = require("../middleware/authMiddleware");

// View all accommodations
router.get("/", getAccommodations);

// View one accommodation
router.get("/:id", getAccommodationById);

// Create a new accommodation (login required)
router.post("/", protect, createAccommodation);

// Update an accommodation (login required)
router.put("/:id", protect, updateAccommodation);

// Delete an accommodation (login required)
router.delete("/:id", protect, deleteAccommodation);

module.exports = router;