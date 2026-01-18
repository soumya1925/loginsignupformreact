import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="home-container">
      <h1>Welcome, {user.name} 👋</h1>
      <p>Email: {user.email}</p>
      <p>Age: {user.age}</p>

      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}
