const mongoose = require("mongoose");

const accommodationSchema = new mongoose.Schema(
    {
        host: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        title: {
            type: String,
            required: true,
            trim: true
        },

        location: {
            type: String,
            required: true
        },

        description: {
            type: String,
            required: true
        },

        propertyType: {
            type: String,
            required: true
        },

        bedrooms: {
            type: Number,
            required: true,
            min: 0
        },

        bathrooms: {
            type: Number,
            required: true,
            min: 0
        },

        maxGuests: {
            type: Number,
            required: true,
            min: 1
        },

        pricePerNight: {
            type: Number,
            required: true,
            min: 0
        },

        amenities: [{
            type: String
        }],

        images: [{
            type: String
        }],

        weeklyDiscount: {
            type: Number,
            default: 0
        },

        cleaningFee: {
            type: Number,
            default: 0
        },

        serviceFee: {
            type: Number,
            default: 0
        },

        occupancyTaxes: {
            type: Number,
            default: 0
        }
    },
    {
        timestamps: true
    }
);

const Accommodation = mongoose.model(
    "Accommodation",
    accommodationSchema
);

module.exports = Accommodation;