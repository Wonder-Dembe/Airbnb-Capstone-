
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function AccommodationList({ searchLocation = "" }) {
  const navigate = useNavigate();

  const [accommodations, setAccommodations] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAccommodations = async () => {
      try {
        const response = await API.get("/accommodations");
        setAccommodations(response.data);
      } catch (err) {
        console.error("Error fetching accommodations:", err);
        setError("Unable to load accommodations. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchAccommodations();
  }, []);

  const filteredAccommodations = accommodations.filter((accommodation) =>
    accommodation.location
      ?.toLowerCase()
      .includes(searchLocation.trim().toLowerCase())
  );

  const toggleFavorite = (event, accommodationId) => {
    event.stopPropagation();

    setFavorites((previousFavorites) =>
      previousFavorites.includes(accommodationId)
        ? previousFavorites.filter((id) => id !== accommodationId)
        : [...previousFavorites, accommodationId]
    );
  };

  if (loading) {
    return <p>Loading accommodations...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (filteredAccommodations.length === 0) {
    return (
      <p>
        {searchLocation.trim()
          ? `No properties found in ${searchLocation}.`
          : "No accommodations available yet."}
      </p>
    );
  }

  return (
    <div className="accommodation-grid">
      {filteredAccommodations.map((accommodation) => (
        <article
          className="accommodation-card"
          key={accommodation._id}
          onClick={() =>
            navigate(`/accommodation/${accommodation._id}`)
          }
        >
          <div className="accommodation-image-container">
            <img
              src={
                accommodation.images?.[0] ||
                "https://placehold.co/600x400?text=Property+Image"
              }
              alt={accommodation.title}
            />

            <button
              type="button"
              className="favorite-button"
              aria-label={
                favorites.includes(accommodation._id)
                  ? "Remove from favourites"
                  : "Add to favourites"
              }
              onClick={(event) =>
                toggleFavorite(event, accommodation._id)
              }
            >
              {favorites.includes(accommodation._id) ? "♥" : "♡"}
            </button>
          </div>

          <div className="accommodation-info">
            <h3>{accommodation.title}</h3>
            <p>{accommodation.location}</p>
            <p>
              {accommodation.bedrooms} bedrooms ·{" "}
              {accommodation.bathrooms} bathrooms
            </p>
            <p>
              <strong>
                R{accommodation.pricePerNight}
              </strong>{" "}
              per night
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}

export default AccommodationList;

