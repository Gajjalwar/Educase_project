import React from "react";
import { useNavigate } from "react-router-dom";

export default function WelcomePage() {
  const navigate = useNavigate();

  return (
    <div style={container}>
      <div style={content}>
        <h1 style={title}>Welcome to PopX</h1>
        <p style={subtitle}>
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit,
        </p>

        <button
          style={primaryBtn}
          onClick={() => navigate("/create-account")}
        >
          Create Account
        </button>

       <button
         style={secondaryBtn}
         onClick={() => navigate("/login")}
        >
           Already Registered? Login
       </button>
      </div>
    </div>
  );
}

const container = {
  height: "100vh",
  backgroundColor: "#f5f5f5",
  display: "flex",
  alignItems: "flex-end",
  justifyContent: "center",
};

const content = {
  width: "100%",
  maxWidth: "400px",
  padding: "20px",
};

const title = {
  fontSize: "28px",
  fontWeight: "700",
};

const subtitle = {
  color: "#8c8c8c",
  marginBottom: "30px",
};

const primaryBtn = {
  width: "100%",
  padding: "15px",
  borderRadius: "10px",
  border: "none",
//   background: "linear-gradient(90deg, #6a11cb, #2575fc)",
    backgroundColor: "#6a11cb",
  color: "#fff",
  marginBottom: "15px",
};

const secondaryBtn = {
  width: "100%",
  padding: "15px",
  borderRadius: "10px",
  border: "none",
  backgroundColor: "#d9c7f7",
};