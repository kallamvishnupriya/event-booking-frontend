import { useEffect, useState } from "react";
import API from "../api/axios";

function MyBookings() {

  const [bookings, setBookings] = useState([]);

  const fetchBookings = async () => {
    try {
      const res = await API.get("bookings/my/");
      setBookings(res.data);
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <div className="events-container">

      <h1>📌 My Bookings</h1>

      <div className="bookings-grid">

        {bookings.length === 0 ? (
          <p>No bookings yet</p>
        ) : (
          bookings.map((booking) => (

            <div className="booking-card" key={booking.id}>

              <h3>🎟 {booking.event_title}</h3>

              <p><strong>ID:</strong> {booking.id}</p>

              <p>
                📅 {new Date(booking.booked_at).toLocaleString()}
              </p>

            </div>

          ))
        )}

      </div>
    </div>
  );
}

export default MyBookings;