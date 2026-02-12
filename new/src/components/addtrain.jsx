import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export const AddTrain = () => {
  const navigate = useNavigate();

  const [train, setTrain] = useState({
    trainNumber: "",
    trainName: "",
    source: "",
    destination: "",
    classType: "",
    quota: "",
    journeyDate: "",
    seatsAvailable: "",
    fare: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTrain({ ...train, [name]: value });
  };

  const validateForm = () => {
    if (
      !train.trainNumber ||
      !train.trainName ||
      !train.source ||
      !train.destination ||
      !train.classType ||
      !train.quota ||
      !train.journeyDate ||
      !train.seatsAvailable ||
      !train.fare
    ) {
      setMessage("Please fill all fields.");
      return false;
    }

    if (train.seatsAvailable <= 0) {
      setMessage("Seats must be greater than 0.");
      return false;
    }

    if (train.fare <= 0) {
      setMessage("Fare must be greater than 0.");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!validateForm()) return;

    setLoading(true);

    try {
      const res = await fetch("http://localhost:8080/api/trains", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(train),
      });

      if (!res.ok) {
        const errorText = await res.text();
        setMessage(errorText || "Failed to add train.");
        return;
      }

      setMessage("Train added successfully!");

      // Reset form
      setTrain({
        trainNumber: "",
        trainName: "",
        source: "",
        destination: "",
        classType: "",
        quota: "",
        journeyDate: "",
        seatsAvailable: "",
        fare: "",
      });

    } catch (err) {
      console.error(err);
      setMessage("Error connecting to server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "50px auto",
        padding: "25px",
        border: "1px solid #ccc",
        borderRadius: "10px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        backgroundColor: "#fff",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        Add Train
      </h2>

      <form onSubmit={handleSubmit}>
        <input
          name="trainNumber"
          placeholder="Train Number"
          value={train.trainNumber}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          name="trainName"
          placeholder="Train Name"
          value={train.trainName}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          name="source"
          placeholder="Source"
          value={train.source}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          name="destination"
          placeholder="Destination"
          value={train.destination}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          name="classType"
          placeholder="Class (SL / 3A / 2A)"
          value={train.classType}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          name="quota"
          placeholder="Quota (General / Tatkal)"
          value={train.quota}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          type="date"
          name="journeyDate"
          value={train.journeyDate}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          type="number"
          name="seatsAvailable"
          placeholder="Seats Available"
          value={train.seatsAvailable}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          type="number"
          name="fare"
          placeholder="Fare"
          value={train.fare}
          onChange={handleChange}
          style={inputStyle}
        />

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "#4CAF50",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            marginTop: "10px",
          }}
        >
          {loading ? "Adding..." : "Add Train"}
        </button>
      </form>

      {message && (
        <p
          style={{
            marginTop: "15px",
            textAlign: "center",
            color: message.includes("success") ? "green" : "red",
          }}
        >
          {message}
        </p>
      )}

      <button
        onClick={() => navigate("/admin")}
        style={{
          marginTop: "15px",
          width: "100%",
          padding: "10px",
          backgroundColor: "#2196F3",
          color: "white",
          border: "none",
          borderRadius: "6px",
        }}
      >
        Back to Admin Dashboard
      </button>
    </div>
  );
};

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "12px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};
