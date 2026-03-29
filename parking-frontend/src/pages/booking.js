import React, { useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function Booking() {
    const { slotNumber } = useParams();
    const navigate = useNavigate();
    const [vehicleNumber, setVehicleNumber] = useState("");
    const [duration, setDuration] = useState("1");

    const handleBooking = async (e) => {
        e.preventDefault();
        const userData = JSON.parse(localStorage.getItem("user"));
        const userId = userData?.id || userData?._id; // Standardize ID key

        try {
            await axios.post("http://localhost:5000/book-slot", {
                slotNumber,
                userId,
                vehicleNumber,
                duration: parseInt(duration)
            });
            alert(`Slot ${slotNumber} Booked!`);
            navigate("/");
        } catch (err) {
            alert(err.response?.data?.message || "Booking failed");
        }
    };

    return (
        <div className="auth-wrapper">
            <form className="form-box" onSubmit={handleBooking}>
                <h2>Book Slot {slotNumber}</h2>
                <div className="input-group">
                    <input 
                        type="text" 
                        placeholder="Vehicle Number" 
                        required 
                        onChange={(e) => setVehicleNumber(e.target.value)} 
                    />
                    <div className="duration-selector">
                        <label>Parking Duration (Hours)</label>
                        <select value={duration} onChange={(e) => setDuration(e.target.value)}>
                            <option value="1">1 Hour</option>
                            <option value="2">2 Hours</option>
                            <option value="4">4 Hours</option>
                        </select>
                    </div>
                </div>
                <button type="submit" className="main-btn">Confirm Booking</button>
            </form>
        </div>
    );
}

export default Booking;