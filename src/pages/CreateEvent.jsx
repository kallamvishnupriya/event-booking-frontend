import { useState } from "react";
import API from "../api/axios";

function CreateEvent({ onCreated }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [capacity, setCapacity] = useState("");

  const [loading, setLoading] = useState(false);

  const handleCreate = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await API.post("events/create/", {
        title,
        description,
        date,
        location,
        capacity,
      });

      alert("🎉 Event created successfully!");

      // IMPORTANT: clear form
      setTitle("");
      setDescription("");
      setDate("");
      setLocation("");
      setCapacity("");

      // IMPORTANT: force reload events page
      if (onCreated) onCreated();

    } catch (err) {
      console.log(err.response?.data || err.message);
      alert("❌ Failed to create event");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h1>Create Event</h1>

        <form onSubmit={handleCreate}>
          <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <input placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} />
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          <input placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} />
          <input type="number" placeholder="Capacity" value={capacity} onChange={(e) => setCapacity(e.target.value)} />

          <button type="submit" disabled={loading}>
            {loading ? "Creating..." : "Create Event"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateEvent;