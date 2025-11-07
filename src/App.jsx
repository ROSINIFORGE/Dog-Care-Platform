import React from "react";
import HomePage from "./pages/HomePage";
import { Routes, Route } from "react-router-dom";
import ServicesPage from "./pages/ServicesPage";
import MainLayouts from "./pages/Layout/MainLayout";
import Whoweare from "./pages/Whoweare";
import Getintouch from "./pages/Getintouch";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<MainLayouts />}>
          <Route index element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/whoweare" element={<Whoweare />} />
          <Route path="/getintouch" element={<Getintouch />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
