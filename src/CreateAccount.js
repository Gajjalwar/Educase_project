import React from "react";
import { useNavigate } from "react-router-dom";

export default function CreateAccount() {
  const navigate = useNavigate(); 

  return (
    <div style={container}>
      <div style={content}>
        <h1 style={title}>
          Create your <br /> PopX account
        </h1>

        <Input label="Full Name*" />
        <Input label="Phone number*" />
        <Input label="Email address*" />
        <Input label="Password *" />
        <Input label="Company name" />

        <p>Are you an Agency?*</p>

        <div>
          <label>
            <input type="radio" name="agency" defaultChecked /> Yes
          </label>

          <label style={{ marginLeft: "20px" }}>
            <input type="radio" name="agency" /> No
          </label>
        </div>
      </div>

     
      <button style={btn} onClick={() => navigate("/profile")}>
        Create Account
      </button>
    </div>
  );
}

function Input({ label }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <label style={{ color: "#6a11cb" }}>{label}</label>
      <input style={input} placeholder="Marry Doe" />
    </div>
  );
}

const container = {
  height: "100vh",
  backgroundColor: "#f5f5f5",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
};

const content = {
  padding: "20px",
};

const title = {
  fontSize: "28px",
  fontWeight: "700",
  marginBottom: "30px",
};

const input = {
  width: "100%",
  padding: "15px",
  borderRadius: "10px",
  border: "1px solid #ccc",
};

const btn = {
  margin: "20px",
  padding: "15px",
  borderRadius: "10px",
  border: "none",
  background: "linear-gradient(90deg, #6a11cb, #2575fc)",
  color: "#fff",
};