
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";

function MyReservations() {
  const navigate = useNavigate();

  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchReservations = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      try {
        const response = await API.get("/reservations/my-reservations");
        setReservations(response.data);
      } catch (err) {
        console.error("Error fetching reservations:", err);
        setError(
          err.response?.data?.message ||
            "Unable to load your reservations."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchReservations();
  }, [navigate]);

  const cancelReservation = async (reservationId) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this reservation?"
    );

    if (!confirmed) return;

    try {
      await API.delete(`/reservations/${reservationId}`);

      setReservations((previousReservations) =>
        previousReservations.map((reservation) =>
          reservation._id === reservationId
            ? { ...reservation, status: "cancelled" }
            : reservation
        )
      );

      alert("Reservation cancelled successfully.");
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Unable to cancel this reservation."
      );
    }
  };

  if (loading) {
    return <p>Loading your reservations...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <main className="reservations-page">
      <h1>My Reservations</h1>
      <p>Manage your Airbnb bookings.</p>

      {reservations.length === 0 ? (
        <div className="empty-reservations">
          <h2>No reservations yet</h2>
          <p>When you book a property, it will appear here.</p>
          <Link to="/">Explore stays</Link>
        </div>
      ) : (
        <div className="reservations-list">
          {reservations.map((reservation) => (
            <article
              className="reservation-card"
              key={reservation._id}
            >
              <img
                src={
                  reservation.accommodation?.images?.[0] ||
                  "https://placehold.co/600x400?text=Property+Image"
                }
                alt={
                  reservation.accommodation?.title ||
                  "Accommodation"
                }
              />

              <div className="reservation-info">
                <h2>
                  {reservation.accommodation?.title ||
                    "Accommodation"}
                </h2>

                <p>
                  {reservation.accommodation?.location ||
                    "Location unavailable"}
                </p>

                <p>
                  Check-in:{" "}
                  {new Date(reservation.checkIn).toLocaleDateString()}
                </p>

                <p>
                  Check-out:{" "}
                  {new Date(reservation.checkOut).toLocaleDateString()}
                </p>

                <p>Guests: {reservation.guests}</p>

                <p>
                  Total price:{" "}
                  <strong>
                    R{Number(reservation.totalPrice).toLocaleString("en-ZA")}
                  </strong>
                </p>

                <p>
                  Status:{" "}
                  <strong className={`status-${reservation.status}`}>
                    {reservation.status}
                  </strong>
                </p>

                {reservation.status !== "cancelled" && (
                  <button
                    type="button"
                    className="cancel-reservation-button"
                    onClick={() =>
                      cancelReservation(reservation._id)
                    }
                  >
                    Cancel reservation
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

export default MyReservations;
