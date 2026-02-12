import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Booking = () => {
  const [train, setTrain] = useState(null);
  const [passengers, setPassengers] = useState([]);
  const [selectedPassengers, setSelectedPassengers] = useState([]);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    // Load selected train from localStorage
    const storedTrain = JSON.parse(localStorage.getItem("selectedTrain"));
    if (!storedTrain) {
      setMessage("No train selected!");
      return;
    }
    setTrain(storedTrain);

    // Load Passenger Master list
    fetch(`http://localhost:8080/api/users/${user.id}/passengers`)
      .then((res) => res.json())
      .then((data) => setPassengers(data))
      .catch((err) => console.error(err));
  }, [user]);

  const handlePassengerSelect = (passenger) => {
    if (selectedPassengers.includes(passenger)) {
      setSelectedPassengers(selectedPassengers.filter((p) => p !== passenger));
    } else {
      setSelectedPassengers([...selectedPassengers, passenger]);
    }
  };

  const handleBook = async () => {
    if (selectedPassengers.length === 0) {
      setMessage("Select at least one passenger!");
      return;
    }

    const bookingData = {
      train: { id: train.id },
      user: { id: user.id },
      dateOfJourney: train.date,
      classType: train.classType,
      quota: train.quota,
      amount: selectedPassengers.length * train.fare,
      passengers: selectedPassengers.map((p) => ({
        name: p.name,
        age: p.age,
        gender: p.gender,
        berth: p.berth,
      })),
    };

    try {
      const res = await fetch("http://localhost:8080/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingData),
      });

      if (!res.ok) {
        const errorText = await res.text();
        setMessage(errorText);
        return;
      }

      const data = await res.json();
      localStorage.setItem("bookingId", data.id);
      navigate("/confirmation");
    } catch (err) {
      console.error(err);
      setMessage("Booking failed!");
    }
  };

  if (!train) {
    return <div style={{ textAlign: "center", marginTop: "50px" }}>{message}</div>;
  }

  return (
    <div style={{ maxWidth: "700px", margin: "50px auto" }}>
      <h2>Booking for {train.trainName} ({train.trainNumber})</h2>
      <p>
        From: {train.source} To: {train.destination} | Date: {train.date}
      </p>
      <p>Class: {train.classType} | Quota: {train.quota}</p>

      <h3>Select Passengers</h3>
      {passengers.length === 0 && <p>No passengers found. Please add from Passenger Master.</p>}
      {passengers.length > 0 && (
        <table border="1" cellPadding="8" style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>Select</th>
              <th>Name</th>
              <th>Age</th>
              <th>Gender</th>
              <th>Berth</th>
            </tr>
          </thead>
          <tbody>
            {passengers.map((p, index) => (
              <tr key={index}>
                <td>
                  <input
                    type="checkbox"
                    checked={selectedPassengers.includes(p)}
                    onChange={() => handlePassengerSelect(p)}
                  />
                </td>
                <td>{p.name}</td>
                <td>{p.age}</td>
                <td>{p.gender}</td>
                <td>{p.berth}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <p style={{ marginTop: "20px" }}>
        Total Fare: ₹{selectedPassengers.length * train.fare}
      </p>

      <button
        onClick={handleBook}
        style={{ padding: "10px 20px", backgroundColor: "#4CAF50", color: "#fff", border: "none", borderRadius: "5px" }}
      >
        Confirm Booking
      </button>

      {message && <p style={{ color: "red", marginTop: "15px" }}>{message}</p>}
    </div>
  );
};

export default Booking;
