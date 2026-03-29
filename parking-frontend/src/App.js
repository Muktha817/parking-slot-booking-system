import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import Slots from "./pages/slot";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Booking from "./pages/booking";
import MyBookings from "./pages/mybooking";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser && savedUser !== "undefined") {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        localStorage.removeItem("user");
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    window.location.href = "/login";
  };

  return (
    <Router>
      <header className="main-header">
        <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
          <h1>🚗 Parking Booking</h1>
        </Link>
        <nav className="nav-menu">
          {user ? (
            <>
              <span className="nav-item">Hi, {user.name}</span>
              <Link to="/my-bookings" className="nav-item">My Bookings</Link>
              <button onClick={handleLogout} className="main-btn logout-btn">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-item">Login</Link>
              <Link to="/signup" className="nav-item">Signup</Link>
            </>
          )}
        </nav>
      </header>

      <div className="container">
        <Routes>
          <Route path="/" element={<Slots />} />
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/booking/:slotNumber" element={user ? <Booking /> : <Navigate to="/login" />} />
          <Route path="/my-bookings" element={user ? <MyBookings /> : <Navigate to="/login" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;