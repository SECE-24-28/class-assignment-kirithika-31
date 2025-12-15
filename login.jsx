// Login.jsx
import React, { useState } from "react";
import Navbar from "./Navbar";
import "./login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [success, setSuccess] = useState("");   // success message
  const [error, setError] = useState("");       // error message

  function handleSubmit(e) {
    e.preventDefault();

    // demo check – replace with real API call
    if (email === "test@gmail.com" && password === "123456") {
      setError("");
      setSuccess("Login successful!");
    } else {
      setSuccess("");
      setError("Invalid email or password");
    }
  }

  return (
    <>
      <Navbar />
      <div className="login-container">
        <div className="login-card">
          <h1>Login</h1>

          <form onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {error && <p className="error">{error}</p>}
            {success && <p className="success">{success}</p>}

            <button type="submit">Login</button>
          </form>
        </div>
      </div>
    </>
  );
}

export default Login;
