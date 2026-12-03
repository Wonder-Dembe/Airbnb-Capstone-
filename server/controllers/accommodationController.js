const Accommodation = require("../models/Accommodation");

// Create a new accommodation
const createAccommodation = async (req, res) => {
    try {
        const accommodation = await Accommodation.create({
            ...req.body,
            host: req.user._id
        });

        res.status(201).json({
            message: "Accommodation created successfully!",
            accommodation
        });

    } catch (error) {
        res.status(400).json({
            message: "Failed to create accommodation.",
            error: error.message
        });
    }
};

// Get all accommodations
const getAccommodations = async (req, res) => {
    try {
        const accommodations = await Accommodation.find()
            .populate("host", "firstName lastName email");

        res.status(200).json(accommodations);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch accommodations.",
            error: error.message
        });
    }
};

// Get one accommodation
const getAccommodationById = async (req, res) => {
    try {
        const accommodation = await Accommodation.findById(req.params.id)
            .populate("host", "firstName lastName email");

        if (!accommodation) {
            return res.status(404).json({
                message: "Accommodation not found."
            });
        }

        res.status(200).json(accommodation);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch accommodation.",
            error: error.message
        });
    }
};

// Update an accommodation
const updateAccommodation = async (req, res) => {
    try {
        const accommodation = await Accommodation.findById(req.params.id);

        if (!accommodation) {
            return res.status(404).json({
                message: "Accommodation not found."
            });
        }

        if (
            accommodation.host.toString() !== req.user._id.toString() &&
            req.user.role !== "admin"
        ) {
            return res.status(403).json({
                message: "Not authorised to update this accommodation."
            });
        }

        const updatedAccommodation = await Accommodation.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        res.status(200).json({
            message: "Accommodation updated successfully!",
            accommodation: updatedAccommodation
        });

    } catch (error) {
        res.status(400).json({
            message: "Failed to update accommodation.",
            error: error.message
        });
    }
};

// Delete an accommodation
const deleteAccommodation = async (req, res) => {
    try {
        const accommodation = await Accommodation.findById(req.params.id);

        if (!accommodation) {
            return res.status(404).json({
                message: "Accommodation not found."
            });
        }

        if (
            accommodation.host.toString() !== req.user._id.toString() &&
            req.user.role !== "admin"
        ) {
            return res.status(403).json({
                message: "Not authorised to delete this accommodation."
            });
        }

        await accommodation.deleteOne();

        res.status(200).json({
            message: "Accommodation deleted successfully!"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete accommodation.",
            error: error.message
        });
    }
};

module.exports = {
    createAccommodation,
    getAccommodations,
    getAccommodationById,
    updateAccommodation,
    deleteAccommodation
};