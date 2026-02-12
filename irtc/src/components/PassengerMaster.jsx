import React, { useState, useEffect } from "react";

const PassengerMaster = () => {
  const [passengers, setPassengers] = useState([]);
  const [formData, setFormData] = useState({ name: "", age: "", gender: "", berth: "" });
  const [message, setMessage] = useState("");

  // Fetch user from localStorage after login
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) return;
    fetch(`http://localhost:8080/api/users/${user.id}/passengers`)
      .then(res => res.json())
      .then(data => setPassengers(data))
      .catch(err => console.error(err));
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleAddPassenger = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`http://localhost:8080/api/users/${user.id}/passengers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const errorText = await res.text();
        setMessage(errorText);
        return;
      }

      const newPassenger = await res.json();
      setPassengers([...passengers, newPassenger]);
      setFormData({ name: "", age: "", gender: "", berth: "" });
      setMessage("Passenger added successfully!");
    } catch (err) {
      console.error(err);
      setMessage("Failed to add passenger!");
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "50px auto" }}>
      <h2>Passenger Master</h2>
      <form onSubmit={handleAddPassenger} style={{ marginBottom: "20px" }}>
        <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} required style={{ marginRight: "10px" }} />
        <input name="age" placeholder="Age" value={formData.age} onChange={handleChange} required type="number" style={{ marginRight: "10px", width: "70px" }} />
        <select name="gender" value={formData.gender} onChange={handleChange} required style={{ marginRight: "10px" }}>
          <option value="">Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
        <select name="berth" value={formData.berth} onChange={handleChange} required>
          <option value="">Berth Preference</option>
          <option value="Lower">Lower</option>
          <option value="Middle">Middle</option>
          <option value="Upper">Upper</option>
        </select>
        <button type="submit" style={{ display: "block", marginTop: "10px" }}>Add Passenger</button>
      </form>

      {message && <p>{message}</p>}

      <h3>Saved Passengers</h3>
      <table border="1" cellPadding="8" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Berth</th>
          </tr>
        </thead>
        <tbody>
          {passengers.map((p, index) => (
            <tr key={index}>
              <td>{p.name}</td>
              <td>{p.age}</td>
              <td>{p.gender}</td>
              <td>{p.berth}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PassengerMaster;
