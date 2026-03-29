import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Slots() {
    const [slots, setSlots] = useState([]);
    const [currentTime, setCurrentTime] = useState(new Date());
    const navigate = useNavigate();

    const fetchSlots = async () => {
        try {
            const res = await axios.get("http://localhost:5000/slots");
            // Sort numerically to fix slot order
            const sorted = res.data.sort((a, b) => parseInt(a.slotNumber) - parseInt(b.slotNumber));
            setSlots(sorted);
        } catch (err) { console.error(err); }
    };

    useEffect(() => {
        fetchSlots();
        const syncInterval = setInterval(fetchSlots, 10000); // Sync data every 10s
        const timerInterval = setInterval(() => setCurrentTime(new Date()), 1000); // Ticker every 1s

        return () => {
            clearInterval(syncInterval);
            clearInterval(timerInterval);
        };
    }, []);

    const calculateCountdown = (endTime) => {
        const diff = new Date(endTime) - currentTime;
        if (diff <= 0) return "Expiring...";

        const hours = Math.floor(diff / (1000 * 60 * 60));
        const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const secs = Math.floor((diff % (1000 * 60)) / 1000);

        return `${hours}h ${mins}m ${secs}s`;
    };

    return (
        <div style={{ padding: "20px", textAlign: "center" }}>
            <h2 style={{ marginBottom: "30px" }}>Live Parking Status</h2>
            <div className="slots-container">
                {slots.map(slot => (
                    <div 
                        key={slot._id}
                        className={`slot-card ${slot.isBooked ? "slot-booked" : "slot-free"}`}
                        onClick={() => !slot.isBooked && navigate(`/booking/${slot.slotNumber}`)}
                    >
                        <div style={{ fontSize: "2.5rem" }}>{slot.isBooked ? "🚗" : "🅿️"}</div>
                        <h3>Slot {slot.slotNumber}</h3>
                        
                        {slot.isBooked ? (
                            <div style={{ marginTop: "10px" }}>
                                <p style={{ color: "#ef4444", fontWeight: "bold" }}>Occupied</p>
                                <div style={{ fontSize: "0.85rem", background: "#fee2e2", padding: "5px", borderRadius: "5px", marginTop: "5px" }}>
                                    Free in: <br/> <strong>{calculateCountdown(slot.endTime)}</strong>
                                </div>
                            </div>
                        ) : (
                            <p style={{ color: "#10b981", fontWeight: "bold" }}>Available</p>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Slots;