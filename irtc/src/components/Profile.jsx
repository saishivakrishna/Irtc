import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) navigate("/");
    else setUser(JSON.parse(storedUser));
  }, []);

  if (!user) return null;

  return (
    <div style={{ maxWidth: "600px", margin: "50px auto" }}>
      <h2>Welcome, {user.name}</h2>
      <p>Email: {user.email}</p>
      <button onClick={() => navigate("/payment")}>Add Payment Details</button>
      <button onClick={() => navigate("/passenger")}>Passenger Master</button>
      <button onClick={() => navigate("/search")}>Search Trains</button>
    </div>
  );
};

export default Profile;
