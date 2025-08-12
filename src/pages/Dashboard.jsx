import React from "react";
// Import useNavigate
import { Card, Button, Row, Col } from "react-bootstrap";

import "../styles/Dashboard.css";
import MyForm from "../components/Myform"; // Import the MyForm component

function Dashboard() {
 

  return (
    <div>
      
      <MyForm /> {/* Render the MyForm component */}
    </div>
  );
}

export default Dashboard;
  

