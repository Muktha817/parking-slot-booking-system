import React, { useEffect, useState } from "react";
import axios from "axios";

function MyBookings() {
    const [bookings, setBookings] = useState([]);
    
    // Retrieve user from localStorage
    const savedUser = localStorage.getItem("user");
    const user = savedUser ? JSON.parse(savedUser) : null;

    useEffect(() => {
        const fetchMyBookings = async () => {
            // Ensure we have a user ID before making the request
            if (user && user.id) {
                try {
                    const res = await axios.get(`http://localhost:5000/my-bookings/${user.id}`);
                    setBookings(res.data);
                } catch (err) {
                    console.error("Fetch error:", err);
                }
            }
        };
        fetchMyBookings();
    }, []); // Only run once on mount

    return (
        <div style={{ padding: '20px', textAlign: 'center' }}>
            <h2>My Reservations</h2>
            {bookings.length === 0 ? (
                <p>No active bookings found.</p>
            ) : (
                <div className="slots-container">
                    {bookings.map((b) => (
                        <div key={b._id} className="slot-card slot-booked">
                            <h3>Slot {b.slotNumber}</h3>
                            <p><strong>Vehicle:</strong> {b.vehicleNumber}</p>
                            <p><strong>Expires:</strong> {new Date(b.endTime).toLocaleTimeString()}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

// FIX: Ensure this matches the function name exactly
export default MyBookings;