import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export const Search = () => {
  const [searchData, setSearchData] = useState({
    source: "",
    destination: "",
    date: "",
  });
  const [trains, setTrains] = useState([]);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSearchData({ ...searchData, [name]: value });
  };

  const handleSearch = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(
        `http://localhost:8080/api/trains?source=${searchData.source}&destination=${searchData.destination}`
      );

      if (!res.ok) {
        const errorText = await res.text();
        setMessage(errorText);
        return;
      }

      const data = await res.json();
      if (data.length === 0) {
        setMessage("No trains available for this route.");
      } else {
        setMessage("");
      }
      setTrains(data);
    } catch (err) {
      console.error(err);
      setMessage("Search failed!");
    }
  };

  const handleBook = (train) => {
    localStorage.setItem(
      "selectedTrain",
      JSON.stringify({ ...train, date: searchData.date })
    );
    navigate("/booking");
  };

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "50px auto",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "10px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          marginBottom: "25px",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          Search Trains
        </h2>

        <form
          onSubmit={handleSearch}
          style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}
        >
          <input
            name="source"
            placeholder="Source"
            value={searchData.source}
            onChange={handleChange}
            required
            style={{
              padding: "8px",
              borderRadius: "5px",
              border: "1px solid #ccc",
              flex: "1",
            }}
          />

          <input
            name="destination"
            placeholder="Destination"
            value={searchData.destination}
            onChange={handleChange}
            required
            style={{
              padding: "8px",
              borderRadius: "5px",
              border: "1px solid #ccc",
              flex: "1",
            }}
          />

          <input
            name="date"
            type="date"
            value={searchData.date}
            onChange={handleChange}
            required
            style={{
              padding: "8px",
              borderRadius: "5px",
              border: "1px solid #ccc",
            }}
          />

          <button
            type="submit"
            style={{
              padding: "8px 15px",
              borderRadius: "5px",
              border: "none",
              backgroundColor: "#2196f3",
              color: "white",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Search
          </button>
        </form>

        {message && (
          <p style={{ color: "red", marginTop: "10px", textAlign: "center" }}>
            {message}
          </p>
        )}
      </div>

      {trains.length > 0 && (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            background: "white",
            borderRadius: "10px",
            overflow: "hidden",
            boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "#2196f3", color: "white" }}>
              <th style={{ padding: "10px" }}>Train No</th>
              <th style={{ padding: "10px" }}>Name</th>
              <th style={{ padding: "10px" }}>Source</th>
              <th style={{ padding: "10px" }}>Destination</th>
              <th style={{ padding: "10px" }}>Class</th>
              <th style={{ padding: "10px" }}>Quota</th>
              <th style={{ padding: "10px" }}>Seats</th>
              <th style={{ padding: "10px" }}>Fare</th>
              <th style={{ padding: "10px" }}>Book</th>
            </tr>
          </thead>
          <tbody>
            {trains.map((train, index) => (
              <tr
                key={index}
                style={{
                  textAlign: "center",
                  backgroundColor: index % 2 === 0 ? "#f9f9f9" : "#fff",
                }}
              >
                <td style={{ padding: "10px" }}>{train.trainNumber}</td>
                <td style={{ padding: "10px" }}>{train.trainName}</td>
                <td style={{ padding: "10px" }}>{train.source}</td>
                <td style={{ padding: "10px" }}>{train.destination}</td>
                <td style={{ padding: "10px" }}>{train.classType}</td>
                <td style={{ padding: "10px" }}>{train.quota}</td>
                <td style={{ padding: "10px" }}>{train.seatsAvailable}</td>
                <td style={{ padding: "10px" }}>₹{train.fare}</td>
                <td style={{ padding: "10px" }}>
                  <button
                    onClick={() => handleBook(train)}
                    style={{
                      padding: "5px 10px",
                      borderRadius: "5px",
                      border: "none",
                      backgroundColor: "#4CAF50",
                      color: "white",
                      cursor: "pointer",
                    }}
                  >
                    Book
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};
