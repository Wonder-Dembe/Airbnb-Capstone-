const Reservation = require("../models/Reservation");
const Accommodation = require("../models/Accommodation");

// Create a reservation
const createReservation = async (req, res) => {
    try {
        const {
            accommodation,
            checkIn,
            checkOut,
            guests
        } = req.body;

        if (!accommodation || !checkIn || !checkOut || !guests) {
            return res.status(400).json({
                message: "Please provide all required booking details."
            });
        }

        const property = await Accommodation.findById(accommodation);

        if (!property) {
            return res.status(404).json({
                message: "Accommodation not found."
            });
        }

        const startDate = new Date(checkIn);
        const endDate = new Date(checkOut);

        if (
            Number.isNaN(startDate.getTime()) ||
            Number.isNaN(endDate.getTime()) ||
            endDate <= startDate
        ) {
            return res.status(400).json({
                message: "Check-out must be after check-in."
            });
        }

        if (!Number.isInteger(Number(guests)) || Number(guests) < 1 ||
            Number(guests) > property.maxGuests) {
            return res.status(400).json({
                message: "Invalid number of guests for this property."
            });
        }

        const totalNights = Math.ceil(
            (endDate - startDate) / (1000 * 60 * 60 * 24)
        );

        const totalPrice = totalNights * property.pricePerNight
            + property.cleaningFee
            + property.serviceFee
            + property.occupancyTaxes;

        const reservation = await Reservation.create({
            user: req.user._id,
            accommodation,
            checkIn: startDate,
            checkOut: endDate,
            guests: Number(guests),
            totalNights,
            totalPrice
        });

        res.status(201).json({
            message: "Reservation created successfully!",
            reservation
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to create reservation.",
            error: error.message
        });
    }
};

// Get reservations belonging to the logged-in user
const getMyReservations = async (req, res) => {
    try {
        const reservations = await Reservation.find({
            user: req.user._id
        }).populate("accommodation");

        res.status(200).json(reservations);

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch reservations.",
            error: error.message
        });
    }
};

// Cancel a reservation
const cancelReservation = async (req, res) => {
    try {
        const reservation = await Reservation.findById(req.params.id);

        if (!reservation) {
            return res.status(404).json({
                message: "Reservation not found."
            });
        }

        if (
            reservation.user.toString() !== req.user._id.toString() &&
            req.user.role !== "admin"
        ) {
            return res.status(403).json({
                message: "Not authorised to cancel this reservation."
            });
        }

        reservation.status = "cancelled";
        await reservation.save();

        res.status(200).json({
            message: "Reservation cancelled successfully!",
            reservation
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to cancel reservation.",
            error: error.message
        });
    }
};

module.exports = {
    createReservation,
    getMyReservations,
    cancelReservation
};