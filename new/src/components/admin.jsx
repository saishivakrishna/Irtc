import React from 'react'
import { useNavigate } from "react-router-dom";
export const Admin = () => {
      const navigate = useNavigate();
  return (
    <div>
        <button onClick={() => navigate("/addTrain")} style={{ margin: "5px", padding: "10px" }}>
           add trains
        </button>
    </div>
  )
}
