import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

export const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) navigate("/profile");
  }, [navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validateForm = () => {
    if (!formData.email || !formData.password) {
      setMessage("Please enter email and password.");
      return false;
    }
    return true;
  };

  // ✅ Normal User Login
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("http://localhost:8080/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        setMessage("Invalid user credentials");
        return;
      }

      const data = await res.json();
      localStorage.setItem("user", JSON.stringify(data));
      navigate("/profile");
    } catch (err) {
      setMessage("Login failed!");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Admin Login
  const handleAdminLogin = () => {
    if (
      formData.email === "admin@gmail.com" &&
      formData.password === "admin123"
    ) {
      const adminUser = {
        name: "Admin",
        email: "admin@gmail.com",
        role: "ADMIN",
      };

      localStorage.setItem("user", JSON.stringify(adminUser));
      navigate("/admin");
    } else {
      setMessage("Invalid admin credentials");
    }
  };

  return (
    <div
      style={{
        maxWidth: "400px",
        margin: "50px auto",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "10px",
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
      }}
    >
      <h2 style={{ textAlign: "center" }}>Login</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
          style={{ width: "100%", marginBottom: "10px", padding: "10px" }}
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
          style={{ width: "100%", marginBottom: "15px", padding: "10px" }}
        />

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: "#2196F3",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            marginBottom: "10px"
          }}
        >
          {loading ? "Logging in..." : "Login as User"}
        </button>
      </form>

      {/* ✅ Admin Login Button */}
      <button
        onClick={handleAdminLogin}
        style={{
          width: "100%",
          padding: "10px",
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
          borderRadius: "5px",
          marginBottom: "10px"
        }}
      >
        Login as Admin
      </button>

      <p style={{ textAlign: "center" }}>
        Don't have an account? <Link to="/register">Register</Link>
      </p>

      {message && (
        <p style={{ color: "red", textAlign: "center" }}>{message}</p>
      )}
    </div>
  );
};
