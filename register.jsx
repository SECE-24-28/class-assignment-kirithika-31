// Register.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import "./login.css"; // reuse same styles

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();

    // simple validation example
    if (!form.name || !form.email || !form.password) {
      setError("Please fill all fields");
      return;
    }

    setError("");

    // TODO: call your API here to register user

    // after successful register -> go to login page
    navigate("/");
  }

  return (
    <>
      <Navbar />
      <div className="login-container">
        <div className="login-card">
          <h1>Register</h1>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
            />

            {error && <p className="error">{error}</p>}

            <button type="submit">Register</button>
          </form>
        </div>
      </div>
    </>
  );
}

export default Register;
