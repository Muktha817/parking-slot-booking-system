import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login({ setUser }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError(""); // Clear previous errors

        try {
            const res = await axios.post("http://localhost:5000/login", { email, password }); //
            
            // Store user data in localStorage
            localStorage.setItem("user", JSON.stringify(res.data));
            
            // Update app state if applicable
            if (setUser) setUser(res.data);
            
            navigate("/"); // Redirect to home/slots grid
        } catch (err) {
            setError(err.response?.data?.message || "Login failed. Check your credentials."); //
        }
    };

    return (
        <div className="auth-wrapper">
            <div className="form-box">
                <h2>Welcome Back</h2>
                <p style={{ color: "#64748b", marginBottom: "20px" }}>Please enter your credentials</p>
                
                {error && <div className="error-alert" style={{ background: '#fee2e2', color: '#ef4444', padding: '10px', borderRadius: '8px', marginBottom: '15px' }}>{error}</div>}

                <form onSubmit={handleLogin}>
                    <div className="input-group">
                        <input 
                            type="email" 
                            placeholder="Email Address" 
                            required 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)} 
                        />
                        <input 
                            type="password" 
                            placeholder="Password" 
                            required 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)} 
                        />
                    </div>
                    <button type="submit" className="main-btn">Login</button>
                </form>
                
                <p style={{ marginTop: "20px" }}>
                    New here? <Link to="/signup">Create an account</Link>
                </p>
            </div>
        </div>
    );
}

export default Login;