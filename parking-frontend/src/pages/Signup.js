import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Signup() {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState({ text: "", type: "" }); // State for message and its color

    const handleSignup = async () => {
        setMessage({ text: "", type: "" });
        if (!name || !email || !password) {
            return setMessage({ text: "Please fill all fields", type: "error" });
        }
        
        try {
            const res = await axios.post("http://localhost:5000/signup", { name, email, password });
            setMessage({ text: res.data.message + " Redirecting to login...", type: "success" });
            setTimeout(() => navigate("/login"), 2000); // Wait 2 seconds so they can read it
        } catch (err) {
            setMessage({ 
                text: err.response?.data?.message || "Signup failed", 
                type: "error" 
            });
        }
    };

    return (
        <div className="auth-wrapper">
            <div className="form-box">
                <h2>Create Account</h2>

                {/* On-display Success or Error Message */}
                {message.text && (
                    <p style={{ color: message.type === "error" ? "red" : "green", fontWeight: "bold" }}>
                        {message.text}
                    </p>
                )}

                <div className="input-group">
                    <input type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
                    <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} />
                    <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
                
                <button className="main-btn" onClick={handleSignup}>Sign Up</button>
                <p style={{ marginTop: "20px" }}>
                    Already have an account? <Link to="/login">Login here</Link>
                </p>
            </div>
        </div>
    );
}

export default Signup;