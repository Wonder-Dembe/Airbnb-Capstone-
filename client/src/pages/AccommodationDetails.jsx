
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api";
import { useNavigate } from "react-router-dom";

function AccommodationDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

const [checkIn, setCheckIn] = useState("");
const [checkOut, setCheckOut] = useState("");
const [guests, setGuests] = useState(1);


  const [accommodation, setAccommodation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [bookingMessage, setBookingMessage] = useState("");
const [bookingError, setBookingError] = useState("");
const [bookingLoading, setBookingLoading] = useState(false);

const handleReservation = async () => {
  setBookingMessage("");
  setBookingError("");

  const token = localStorage.getItem("token");

  if (!token) {
    navigate("/login");
    return;
  }

  if (!checkIn || !checkOut) {
    setBookingError("Please select your check-in and check-out dates.");
    return;
  }

  if (new Date(checkOut) <= new Date(checkIn)) {
    setBookingError("Check-out must be after check-in.");
    return;
  }

  if (guests < 1 || guests > accommodation.maxGuests) {
    setBookingError(
      `Please select between 1 and ${accommodation.maxGuests} guests.`
    );
    return;
  }

  setBookingLoading(true);

  try {
    const response = await API.post("/reservations", {
      accommodation: accommodation._id,
      checkIn,
      checkOut,
      guests,
    });

    setBookingMessage(
      response.data.message || "Reservation created successfully!"
    );
  } catch (err) {
    setBookingError(
      err.response?.data?.message ||
        "Unable to create reservation. Please try again."
    );
  } finally {
    setBookingLoading(false);
  }
};

  const totalNights =
  checkIn && checkOut && new Date(checkOut) > new Date(checkIn)
    ? Math.ceil(
        (new Date(checkOut) - new Date(checkIn)) /
          (1000 * 60 * 60 * 24)
      )
    : 0;

const totalPrice =
  accommodation && totalNights > 0
    ? totalNights * accommodation.pricePerNight +
      (accommodation.cleaningFee || 0) +
      (accommodation.serviceFee || 0) +
      (accommodation.occupancyTaxes || 0)
    : 0;

  useEffect(() => {
    const fetchAccommodation = async () => {
      try {
        const response = await API.get(`/accommodations/${id}`);
        setAccommodation(response.data);
      } catch (err) {
        console.error("Error fetching accommodation:", err);
        setError("Unable to load property details.");
      } finally {
        setLoading(false);
      }
    };

    fetchAccommodation();
  }, [id]);

  if (loading) return <p>Loading property details...</p>;
  if (error) return <p>{error}</p>;
  if (!accommodation) return <p>Property not found.</p>;

  return (
    <div className="property-details">
      <h1>{accommodation.title}</h1>
      <p>{accommodation.location}</p>

      <img
        src={
          accommodation.images?.[0] ||
          "https://placehold.co/900x600?text=Property+Image"
        }
        alt={accommodation.title}
        className="property-main-image"
      />

      <h2>About this property</h2>
      <p>{accommodation.description}</p>

      <h3>Property information</h3>
      <p>{accommodation.propertyType}</p>
      <p>{accommodation.bedrooms} bedrooms</p>
      <p>{accommodation.bathrooms} bathrooms</p>
      <p>Maximum guests: {accommodation.maxGuests}</p>

      <h3>Amenities</h3>
      <ul>
        {accommodation.amenities?.map((amenity, index) => (
          <li key={index}>{amenity}</li>
        ))}
      </ul>

      <h3>Price</h3>
      <p>R{accommodation.pricePerNight} per night</p>

<div className="booking-section">
  <h2>Reserve this property</h2>

  <div className="booking-field">
    <label>Check-in date</label>
    <input
      type="date"
      value={checkIn}
      min={new Date().toISOString().split("T")[0]}
      onChange={(e) => setCheckIn(e.target.value)}
    />
  </div>

  <div className="booking-field">
    <label>Check-out date</label>
    <input
      type="date"
      value={checkOut}
      min={checkIn || new Date().toISOString().split("T")[0]}
      onChange={(e) => setCheckOut(e.target.value)}
    />
  </div>

  <div className="booking-field">
    <label>Number of guests</label>
    <input
      type="number"
      min="1"
      max={accommodation.maxGuests}
      value={guests}
      onChange={(e) =>
        setGuests(Number(e.target.value))
      }
    />
    <p>Maximum guests: {accommodation.maxGuests}</p>
  </div>

  <div className="booking-total">
    <h3>Booking summary</h3>
    <p>Price per night: R{accommodation.pricePerNight}</p>
    <p>Total nights: {totalNights}</p>
    <h2>Total: R{totalPrice.toLocaleString("en-ZA")}</h2>
  </div>

    
{bookingError && (
  <p className="auth-error">{bookingError}</p>
)}

{bookingMessage && (
  <p className="booking-success">{bookingMessage}</p>
)}

<button
  type="button"
  className="reserve-button"
  onClick={handleReservation}
  disabled={bookingLoading}
>
  {bookingLoading ? "Reserving..." : "Reserve"}
</button>


</div>

    </div>
  );
}

export default AccommodationDetails;
