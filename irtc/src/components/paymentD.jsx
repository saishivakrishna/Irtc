// PaymentD.jsx
import React, { useState } from "react";

const PaymentD = () => {
  const [formData, setFormData] = useState({ type: "", number: "", expiry: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      setMessage("User not logged in!");
      return;
    }

    try {
      const res = await fetch(`http://localhost:8080/api/users/${user.id}/payment`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const errorText = await res.text();
        setMessage(errorText);
        return;
      }

      setMessage("Payment details added successfully!");
    } catch (err) {
      console.error(err);
      setMessage("Failed to add payment details!");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", padding: "20px", border: "1px solid #ccc", borderRadius: "10px" }}>
      <h2>Add Payment Details</h2>
      <form onSubmit={handleSubmit}>
        <input name="type" placeholder="Card/UPI" value={formData.type} onChange={handleChange} required style={{ width: "100%", marginBottom: "10px", padding: "8px" }} />
        <input name="number" placeholder="Card/UPI Number" value={formData.number} onChange={handleChange} required style={{ width: "100%", marginBottom: "10px", padding: "8px" }} />
        <input name="expiry" placeholder="Expiry (MM/YY)" value={formData.expiry} onChange={handleChange} required style={{ width: "100%", marginBottom: "10px", padding: "8px" }} />
        <button type="submit" style={{ width: "100%", padding: "10px", backgroundColor: "#4CAF50", color: "#fff", border: "none", borderRadius: "5px" }}>Save</button>
      </form>
      {message && <p style={{ marginTop: "10px", color: message.includes("successfully") ? "green" : "red" }}>{message}</p>}
    </div>
  );
};

export default PaymentD;
