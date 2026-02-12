import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Trainsea = () => {
  const [searchData, setSearchData] = useState({ source: "", destination: "", date: "" });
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
    // Save selected train and date to localStorage for booking
    localStorage.setItem("selectedTrain", JSON.stringify({ ...train, date: searchData.date }));
    navigate("/booking"); // Redirect to booking page
  };

  return (
    <div style={{ maxWidth: "800px", margin: "50px auto" }}>
      <h2>Search Trains</h2>
      <form onSubmit={handleSearch} style={{ marginBottom: "20px" }}>
        <input
          name="source"
          placeholder="Source"
          value={searchData.source}
          onChange={handleChange}
          required
          style={{ marginRight: "10px" }}
        />
        <input
          name="destination"
          placeholder="Destination"
          value={searchData.destination}
          onChange={handleChange}
          required
          style={{ marginRight: "10px" }}
        />
        <input
          name="date"
          type="date"
          value={searchData.date}
          onChange={handleChange}
          required
          style={{ marginRight: "10px" }}
        />
        <button type="submit">Search</button>
      </form>

      {message && <p style={{ color: "red" }}>{message}</p>}

      {trains.length > 0 && (
        <table border="1" cellPadding="8" style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>Train Number</th>
              <th>Train Name</th>
              <th>Source</th>
              <th>Destination</th>
              <th>Class</th>
              <th>Quota</th>
              <th>Seats Available</th>
              <th>Fare</th>
              <th>Book</th>
            </tr>
          </thead>
          <tbody>
            {trains.map((train, index) => (
              <tr key={index}>
                <td>{train.trainNumber}</td>
                <td>{train.trainName}</td>
                <td>{train.source}</td>
                <td>{train.destination}</td>
                <td>{train.classType}</td>
                <td>{train.quota}</td>
                <td>{train.seatsAvailable}</td>
                <td>₹{train.fare}</td>
                <td>
                  <button onClick={() => handleBook(train)}>Book</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Trainsea;
