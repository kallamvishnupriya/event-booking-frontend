import { useEffect, useState } from "react";
import API from "../api/axios";

function Events({ onRefresh }) {
  const [events, setEvents] = useState([]);
  const [editingEvent, setEditingEvent] = useState(null);
  const [bookedEvents, setBookedEvents] = useState([]);
  const [soldOutEvents, setSoldOutEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const role = localStorage.getItem("role")?.toLowerCase();

  const [form, setForm] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
    capacity: "",
  });

  // ---------------- FETCH EVENTS ----------------
  const fetchEvents = async () => {
    try {
      setLoading(true);

      const res = await API.get("events/");
      setEvents(res.data);

    } catch (err) {
      console.log(err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  // ---------------- FORM ----------------
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // ---------------- EDIT ----------------
  const startEdit = (event) => {
    setEditingEvent(event);

    setForm({
      title: event.title,
      description: event.description,
      date: event.date,
      location: event.location,
      capacity: event.capacity,
    });
  };

  const cancelEdit = () => {
    setEditingEvent(null);

    setForm({
      title: "",
      description: "",
      date: "",
      location: "",
      capacity: "",
    });
  };

  // ---------------- UPDATE ----------------
  const saveUpdate = async (e) => {
    e.preventDefault();

    try {
      await API.put(`events/update/${editingEvent.id}/`, form);

      cancelEdit();
      fetchEvents();
      onRefresh?.();

    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  // ---------------- DELETE ----------------
  const handleDelete = async (id) => {
    try {
      await API.delete(`events/delete/${id}/`);

      fetchEvents();
      onRefresh?.();

    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  // ---------------- BOOK ----------------
  const handleBook = async (id) => {
    try {
      await API.post("bookings/book/", {
        event_id: id,
      });

      setBookedEvents((prev) => [...prev, id]);

    } catch (err) {
      alert(err.response?.data?.error || "Booking failed");
    }
  };

  // ---------------- SOLD OUT ----------------
  const handleSoldOut = async (id) => {
    try {
      await API.post(`events/soldout/${id}/`);

      setSoldOutEvents((prev) =>
        prev.includes(id)
          ? prev.filter((eid) => eid !== id)
          : [...prev, id]
      );

      fetchEvents();
      onRefresh?.();

    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  // ---------------- LOADING ----------------
  if (loading) {
    return (
      <div className="events-container">
        <h1>Loading events...</h1>
      </div>
    );
  }

  return (
    <div className="events-container">
      <h1>🎉 Events</h1>

      {/* EDIT FORM */}
      {editingEvent && (
        <div className="login-card">
          <h2>Edit Event</h2>

          <form onSubmit={saveUpdate}>
            <input name="title" value={form.title} onChange={handleChange} />
            <input name="description" value={form.description} onChange={handleChange} />
            <input type="date" name="date" value={form.date} onChange={handleChange} />
            <input name="location" value={form.location} onChange={handleChange} />
            <input type="number" name="capacity" value={form.capacity} onChange={handleChange} />

            <button type="submit">Save</button>
            <button type="button" onClick={cancelEdit}>Cancel</button>
          </form>
        </div>
      )}

      {/* GRID */}
      <div className="events-grid">
        {events.map((event) => {
          const isBooked = bookedEvents.includes(event.id);
          const isSoldOut = soldOutEvents.includes(event.id);

          return (
            <div className="event-card" key={event.id}>

              {/* SOLD OUT LABEL */}
              {isSoldOut && (
                <h2 style={{ color: "red" }}>🚫 SOLD OUT</h2>
              )}

              <h2>{event.title}</h2>
              <p>{event.description}</p>
              <p>📅 {event.date}</p>
              <p>📍 {event.location}</p>
              <p>👥 Capacity: {event.capacity}</p>

              {/* CUSTOMER */}
              {role === "customer" && (
                <button
                  className="book-btn"
                  onClick={() => handleBook(event.id)}
                  disabled={isBooked || isSoldOut}
                >
                  {isSoldOut
                    ? "Sold Out"
                    : isBooked
                      ? "Already Booked"
                      : "Book Event"}
                </button>
              )}

              {/* ORGANIZER + MANAGER */}
              {(role === "organizer" || role === "manager") && (
                <div className="action-buttons">

                  <button className="edit-btn" onClick={() => startEdit(event)}>
                    Edit
                  </button>

                  <button className="delete-btn" onClick={() => handleDelete(event.id)}>
                    Delete
                  </button>

                  {role === "manager" && (
                    <button
                      className="soldout-btn"
                      onClick={() => handleSoldOut(event.id)}
                    >
                      Toggle Sold Out
                    </button>
                  )}

                </div>
              )}

            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Events;