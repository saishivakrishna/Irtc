import React, { useEffect, useState } from "react";

const Confirmation = () => {
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    // Booking ID stored in localStorage after booking
    const bookingId = localStorage.getItem("bookingId");
    if (!bookingId) return;

    fetch(`http://localhost:8080/api/bookings/${bookingId}`)
      .then(res => res.json())
      .then(data => setBooking(data))
      .catch(err => console.error(err));
  }, []);

  if (!booking) {
    return <div style={{ textAlign: "center", marginTop: "50px" }}><h2>No booking found!</h2></div>;
  }

  return (
    <div style={{ maxWidth: "600px", margin: "50px auto", padding: "20px", border: "1px solid #ccc", borderRadius: "10px" }}>
      <h2>Booking Confirmation</h2>
      <p><strong>PNR:</strong> {booking.pnr}</p>
      <p><strong>Train:</strong> {booking.trainName} ({booking.trainNumber})</p>
      <p><strong>From:</strong> {booking.source} <strong>To:</strong> {booking.destination}</p>
      <p><strong>Date of Journey:</strong> {booking.dateOfJourney}</p>
      <p><strong>Class:</strong> {booking.classType} <strong>Quota:</strong> {booking.quota}</p>

      <h3>Passengers</h3>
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
          {booking.passengers.map((p, index) => (
            <tr key={index}>
              <td>{p.name}</td>
              <td>{p.age}</td>
              <td>{p.gender}</td>
              <td>{p.berth}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <p style={{ marginTop: "20px" }}><strong>Total Amount Paid:</strong> ₹{booking.amount}</p>
      <p>Thank you for booking with IRCTC Simulator!</p>
    </div>
  );
};

export default Confirmation;
