import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import WelcomePage from "./WelcomePage";
import CreateAccount from "./CreateAccount";
import ProfilePage from "./ProfilePage";
import LoginPage from "./LoginPage"; 

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/create-account" element={<CreateAccount />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/login" element={<LoginPage />} /> 
      </Routes>
    </BrowserRouter>
  );
}

export default App;