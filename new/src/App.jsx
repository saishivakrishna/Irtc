import {  Routes, Route } from "react-router-dom";
import {Login} from "./components/login"
import {Register} from "./components/register"
import {Profile} from "./components/profile"
import { Passenger } from "./components/passenger";
import { Payment } from "./components/payment";
import { Search } from "./components/search";
import { AddTrain } from "./components/addtrain";
import { Admin } from "./components/admin";

function App() {
 

  return (
    <>
   
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/passenger" element={<Passenger />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/search" element={<Search />} />
         <Route path="/addTrain" element={<AddTrain/>} />
           <Route path="/admin" element={<Admin/>} />
        </Routes>
    
     
    </>
  )
}

export default App
