
import "./App.css";
import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";

import AccommodationList from "./components/AccommodationList";
import AccommodationDetails from "./pages/AccommodationDetails";
import Register from "./pages/Register";
import Login from "./pages/Login";
import MyReservations from "./pages/MyReservations";

function Home() {
  const [searchLocation, setSearchLocation] = useState("");

  return (
    <div>
      <header>
        <h1>airbnb</h1>

        <nav>
          <Link to="/">Stays</Link>
          <Link to="/">Experiences</Link>
          <Link to="/my-reservations">My Reservations</Link>
          <Link to="/register">Sign Up</Link>
          <Link to="/login">Log In</Link>
        </nav>

        <button
          onClick={() => {
            if (localStorage.getItem("token")) {
              localStorage.removeItem("token");
              localStorage.removeItem("user");
              alert("You have been logged out.");
              window.location.href = "/";
            } else {
              window.location.href = "/login";
            }
          }}
        >
          {localStorage.getItem("token") ? "Log out" : "Sign in"}
        </button>
      </header>

      <main>
        <h2>Find your next stay</h2>
        <p>Discover places to stay around the world.</p>

        <div>
          <input
            type="text"
            placeholder="Where are you going?"
            value={searchLocation}
            onChange={(e) => setSearchLocation(e.target.value)}
          />

          <input type="date" />
          <input type="date" />
          <input type="number" placeholder="Guests" min="1" />

          <button
            onClick={() => {
              if (searchLocation.trim()) {
                alert(`Searching for stays in ${searchLocation}`);
              } else {
                alert("Please enter a destination.");
              }
            }}
          >
            Search
          </button>
        </div>

        <section>
          <h2>Explore available stays</h2>

          <AccommodationList searchLocation={searchLocation} />
        </section>
      </main>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route
        path="/accommodation/:id"
        element={<AccommodationDetails />}
      />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/my-reservations"
        element={<MyReservations />}
      />
    </Routes>
  );
}

export default App;
