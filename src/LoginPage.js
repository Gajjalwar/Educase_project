import React from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const navigate = useNavigate();

  return (
    <div style={container}>
      <div style={content}>
        <h1 style={title}>
          Signin to your <br /> PopX account
        </h1>

        <p style={subtitle}>
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit,
        </p>

        <Input label="Email Address" placeholder="Enter email address" />
        <Input label="Password" placeholder="Enter password" />

        <button style={loginBtn} onClick={() => navigate("/profile")}>
          Login
        </button>
      </div>
    </div>
  );
}

function Input({ label, placeholder }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <label style={{ color: "#6a11cb" }}>{label}</label>
      <input style={input} placeholder={placeholder} />
    </div>
  );
}

const container = {
  height: "100vh",
  backgroundColor: "#f5f5f5",
};

const content = {
  padding: "20px",
};

const title = {
  fontSize: "28px",
  fontWeight: "700",
  marginBottom: "10px",
};

const subtitle = {
  color: "#8c8c8c",
  marginBottom: "30px",
};

const input = {
  width: "100%",
  padding: "15px",
  borderRadius: "10px",
  border: "1px solid #ccc",
};

const loginBtn = {
  width: "100%",
  padding: "15px",
  borderRadius: "10px",
  border: "none",
  backgroundColor: "#ccc",
  color: "#fff",
};