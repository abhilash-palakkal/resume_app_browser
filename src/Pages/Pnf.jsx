

 import React from "react";
import { Link } from "react-router-dom";

function Pnf() {
  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "100px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1 style={{ fontSize: "100px", color: "#0d47a1" }}>404</h1>
      <h2 style={{ fontSize: "28px", color: "#555" }}>Page Not Found</h2>
      <p style={{ color: "#777", fontSize: "18px", marginTop: "10px" }}>
        The page you are looking for doesn’t exist or has been moved.
      </p>
      <Link
        to="/"
        style={{
          display: "inline-block",
          marginTop: "20px",
          padding: "10px 20px",
          backgroundColor: "#0d47a1",
          color: "white",
          borderRadius: "8px",
          textDecoration: "none",
        }}
      >
        Go Back Home
      </Link>
    </div>
  );
}

export default Pnf;
      
