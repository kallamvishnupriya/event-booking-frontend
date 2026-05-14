import { useState, useEffect } from "react";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Events from "./pages/Events";
import MyBookings from "./pages/MyBookings";
import CreateEvent from "./pages/CreateEvent";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [page, setPage] = useState("login");
  const [refreshKey, setRefreshKey] = useState(0);

  const role = localStorage.getItem("role")?.toLowerCase();

  // ---------------- AUTO LOGIN ----------------
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      setLoggedIn(true);
      setPage("events");
    }
  }, []);

  // ---------------- LOGOUT ----------------
  const handleLogout = () => {
    localStorage.clear();
    setLoggedIn(false);
    setPage("login");
  };

  // ---------------- NOT LOGGED IN ----------------
  if (!loggedIn) {
    if (page === "register") {
      return <Register onSwitchToLogin={() => setPage("login")} />;
    }

    return (
      <Login
        onLogin={() => {
          setLoggedIn(true);
          setPage("events");
        }}
        onSwitchToRegister={() => setPage("register")}
      />
    );
  }

  // ---------------- LOGGED IN UI ----------------
  return (
    <div className="app-container">

      {/* NAVBAR */}
      <div className="navbar">
        <h2>🎉 Event Booking System</h2>

        <div className="nav-buttons">

          <button onClick={() => setPage("events")}>
            Events
          </button>

          <button onClick={() => setPage("bookings")}>
            My Bookings
          </button>

          {(role === "organizer" || role === "manager") && (
            <button onClick={() => setPage("create")}>
              Create Event
            </button>
          )}

          <button onClick={handleLogout}>
            Logout
          </button>

        </div>
      </div>

      {/* ---------------- PAGES ---------------- */}

      {page === "events" && (
        <Events
          key={refreshKey}
          onRefresh={() => setRefreshKey((prev) => prev + 1)}
        />
      )}

      {page === "bookings" && <MyBookings />}

      {page === "create" &&
        (role === "organizer" || role === "manager") && (
          <CreateEvent
            onCreated={() => {
              setPage("events");
              setRefreshKey((prev) => prev + 1);
            }}
          />
        )}

    </div>
  );
}

export default App;