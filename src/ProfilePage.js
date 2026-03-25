import React from "react";

export default function ProfilePage() {
  return (
    <div style={profileStyles.container}>
      <h2 style={profileStyles.header}>Account Settings</h2>

      <div style={profileStyles.card}>
        <div style={profileStyles.userRow}>
          <div style={profileStyles.imageWrapper}>
            <img
              src="https://randomuser.me/api/portraits/women/44.jpg"
              alt="user"
              style={profileStyles.image}
            />
            <div style={profileStyles.camera}>📷</div>
          </div>

          <div>
            <h3 style={profileStyles.name}>Marry Doe</h3>
            <p style={profileStyles.email}>Marry@Gmail.Com</p>
          </div>
        </div>

        <p style={profileStyles.desc}>
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
          Erat, Sed Diam
        </p>
      </div>
    </div>
  );
}

const profileStyles = {
  container: {
    padding: "20px",
    backgroundColor: "#f5f5f5",
    height: "100vh",
  },
  header: {
    fontSize: "22px",
    marginBottom: "20px",
  },
  card: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "10px",
  },
  userRow: {
    display: "flex",
    gap: "15px",
    alignItems: "center",
  },
  imageWrapper: {
    position: "relative",
  },
  image: {
    width: "70px",
    height: "70px",
    borderRadius: "50%",
  },
  camera: {
    position: "absolute",
    bottom: "0",
    right: "0",
    backgroundColor: "#6a11cb",
    borderRadius: "50%",
    padding: "5px",
    color: "#fff",
    fontSize: "12px",
  },
  name: {
    margin: 0,
  },
  email: {
    margin: 0,
    color: "#666",
  },
  desc: {
    marginTop: "10px",
    color: "#444",
  },
};