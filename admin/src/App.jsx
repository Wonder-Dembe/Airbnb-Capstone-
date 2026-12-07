
import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "https://airbnb-capstone-0wjr.onrender.com/api";

function App() {
  const [token, setToken] = useState(localStorage.getItem("adminToken") || "");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [accommodations, setAccommodations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState(null);

  const emptyForm = {
    title: "",
    location: "",
    description: "",
    propertyType: "Apartment",
    bedrooms: 1,
    bathrooms: 1,
    maxGuests: 2,
    pricePerNight: 0,
    images: "",
    amenities: "",
    cleaningFee: 0,
    serviceFee: 0,
    occupancyTaxes: 0,
  };

  const [form, setForm] = useState(emptyForm);

  const request = async (url, options = {}) => {
    const response = await fetch(`${API_URL}${url}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(data.message || "Something went wrong.");
    }

    return data;
  };

  const fetchAccommodations = async () => {
    setLoading(true);
    try {
      const data = await request("/accommodations");
      setAccommodations(data);
      setMessage("");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchAccommodations();
    }
  }, [token]);

  const handleLogin = async (event) => {
    event.preventDefault();
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/users/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed.");
      }

      if (data.user?.role !== "admin") {
        throw new Error("Access denied. An administrator account is required.");
      }

      localStorage.setItem("adminToken", data.token);
      setToken(data.token);
      setMessage("Login successful.");
    } catch (error) {
      setMessage(error.message);
    }
  };

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    const payload = {
      ...form,
      bedrooms: Number(form.bedrooms),
      bathrooms: Number(form.bathrooms),
      maxGuests: Number(form.maxGuests),
      pricePerNight: Number(form.pricePerNight),
      cleaningFee: Number(form.cleaningFee),
      serviceFee: Number(form.serviceFee),
      occupancyTaxes: Number(form.occupancyTaxes),
      images: form.images.split(",").map((item) => item.trim()).filter(Boolean),
      amenities: form.amenities.split(",").map((item) => item.trim()).filter(Boolean),
    };

    try {
      if (editingId) {
        await request(`/accommodations/${editingId}`, {
          method: "PUT",
          body: JSON.stringify(payload),
        });
        setMessage("Accommodation updated successfully.");
      } else {
        await request("/accommodations", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        setMessage("Accommodation added successfully.");
      }

      setForm(emptyForm);
      setEditingId(null);
      await fetchAccommodations();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const editAccommodation = (item) => {
    setEditingId(item._id);
    setForm({
      title: item.title || "",
      location: item.location || "",
      description: item.description || "",
      propertyType: item.propertyType || "Apartment",
      bedrooms: item.bedrooms || 1,
      bathrooms: item.bathrooms || 1,
      maxGuests: item.maxGuests || 2,
      pricePerNight: item.pricePerNight || 0,
      images: item.images?.join(", ") || "",
      amenities: item.amenities?.join(", ") || "",
      cleaningFee: item.cleaningFee || 0,
      serviceFee: item.serviceFee || 0,
      occupancyTaxes: item.occupancyTaxes || 0,
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteAccommodation = async (id) => {
    if (!window.confirm("Are you sure you want to delete this property?")) {
      return;
    }

    try {
      await request(`/accommodations/${id}`, { method: "DELETE" });
      setMessage("Accommodation deleted successfully.");
      await fetchAccommodations();
    } catch (error) {
      setMessage(error.message);
    }
  };

  const logout = () => {
    localStorage.removeItem("adminToken");
    setToken("");
    setAccommodations([]);
  };

  if (!token) {
    return (
      <main className="login-container">
        <form className="login-form" onSubmit={handleLogin}>
          <h1>Airbnb Admin</h1>
          <p>Administrator Login</p>

          {message && <p className="message">{message}</p>}

          <input
            type="email"
            placeholder="Admin email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Log In</button>
        </form>
      </main>
    );
  }

  return (
    <main className="admin-container">
      <header className="admin-header">
        <h1>Airbnb Admin Dashboard</h1>
        <button onClick={logout}>Log Out</button>
      </header>

      {message && <p className="message">{message}</p>}

      <section className="admin-section">
        <h2>{editingId ? "Edit Accommodation" : "Add Accommodation"}</h2>

        <form className="property-form" onSubmit={handleSubmit}>
          <input name="title" placeholder="Property title" value={form.title} onChange={handleChange} required />
          <input name="location" placeholder="Location" value={form.location} onChange={handleChange} required />
          <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} required />

          <select name="propertyType" value={form.propertyType} onChange={handleChange}>
            <option>Apartment</option>
            <option>House</option>
            <option>Villa</option>
            <option>Guesthouse</option>
            <option>Other</option>
          </select>

          <input type="number" name="bedrooms" placeholder="Bedrooms" value={form.bedrooms} onChange={handleChange} min="1" required />
          <input type="number" name="bathrooms" placeholder="Bathrooms" value={form.bathrooms} onChange={handleChange} min="1" required />
          <input type="number" name="maxGuests" placeholder="Maximum guests" value={form.maxGuests} onChange={handleChange} min="1" required />
          <input type="number" name="pricePerNight" placeholder="Price per night (R)" value={form.pricePerNight} onChange={handleChange} min="0" required />

          <input name="images" placeholder="Image URLs (separate with commas)" value={form.images} onChange={handleChange} />
          <input name="amenities" placeholder="Amenities (separate with commas)" value={form.amenities} onChange={handleChange} />

          <input type="number" name="cleaningFee" placeholder="Cleaning fee" value={form.cleaningFee} onChange={handleChange} min="0" />
          <input type="number" name="serviceFee" placeholder="Service fee" value={form.serviceFee} onChange={handleChange} min="0" />
          <input type="number" name="occupancyTaxes" placeholder="Occupancy taxes" value={form.occupancyTaxes} onChange={handleChange} min="0" />

          <button type="submit">
            {editingId ? "Update Property" : "Add Property"}
          </button>

          {editingId && (
            <button type="button" onClick={() => {
              setEditingId(null);
              setForm(emptyForm);
            }}>
              Cancel Edit
            </button>
          )}
        </form>
      </section>

      <section className="admin-section">
        <h2>Manage Accommodations</h2>
        <p>Total properties: {accommodations.length}</p>

        {loading ? (
          <p>Loading properties...</p>
        ) : accommodations.length === 0 ? (
          <p>No properties found.</p>
        ) : (
          <div className="admin-property-list">
            {accommodations.map((item) => (
              <article className="admin-property-card" key={item._id}>
                <img
                  src={item.images?.[0] || "https://placehold.co/400x250"}
                  alt={item.title}
                />
                <h3>{item.title}</h3>
                <p>{item.location}</p>
                <p>R{item.pricePerNight} per night</p>

                <button onClick={() => editAccommodation(item)}>
                  Edit
                </button>

                <button onClick={() => deleteAccommodation(item._id)}>
                  Delete
                </button>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default App;

