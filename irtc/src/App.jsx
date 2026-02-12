
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Register from "./components/Register";
import Profile from "./components/Profile";
import {PaymentD} from "./components/paymentD";
import PassengerMaster from "./components/PassengerMaster";
import Trainsea from "./components/Trainsea";
import Booking from "./components/Booking";
import Confirmation from "./components/Confirmation";
import Logins from "./components/Logins";





const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Logins />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/payment" element={<PaymentD />} />
        <Route path="/passenger" element={<PassengerMaster />} />
        <Route path="/search" element={<Trainsea />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/confirmation" element={<Confirmation />} />
      </Routes>
    </Router>
  );
};

export default App;
