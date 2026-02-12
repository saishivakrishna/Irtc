import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Logins = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:8080/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const errorText = await res.text();
        setMessage(errorText);
        return;
      }

      const data = await res.json();
      localStorage.setItem("user", JSON.stringify(data));
      navigate("/profile");
    } catch (err) {
      console.error(err);
      setMessage("Login failed!");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", padding: "20px", border: "1px solid #ccc", borderRadius: "10px" }}>
      <h2 style={{ textAlign: "center" }}>Login</h2>
      <form onSubmit={handleSubmit}>
        <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} required style={{ width: "100%", marginBottom: "10px", padding: "8px" }} />
        <input name="password" type="password" placeholder="Password" value={formData.password} onChange={handleChange} required style={{ width: "100%", marginBottom: "10px", padding: "8px" }} />
        <button type="submit" style={{ width: "100%", padding: "10px", backgroundColor: "#2196F3", color: "#fff", border: "none", borderRadius: "5px" }}>Login</button>
      </form>
      <p>
        Don't have an account? <Link to="/register">Register</Link>
      </p>
      {message && <p style={{ textAlign: "center", marginTop: "15px" }}>{message}</p>}
    </div>
  );
};

export default Logins;
