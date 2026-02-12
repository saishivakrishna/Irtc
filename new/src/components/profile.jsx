import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const Profile = () => {
  
  const navigate = useNavigate();

  
  return (
    <div style={{
      maxWidth: "600px",
      margin: "50px auto",
      padding: "20px",
      border: "1px solid #ccc",
      borderRadius: "10px",
      textAlign: "center"
    }}>
    

      <div style={{ marginTop: "20px" }}>
        <button onClick={() => navigate("/payment")} style={{ margin: "5px", padding: "10px" }}>
           Payment Details
        </button>

        <button onClick={() => navigate("/passenger")} style={{ margin: "5px", padding: "10px" }}>
          Passenger Master
        </button>

        <button onClick={() => navigate("/search")} style={{ margin: "5px", padding: "10px" }}>
          Search Trains
        </button>
      </div>

    
    </div>
  );
};
