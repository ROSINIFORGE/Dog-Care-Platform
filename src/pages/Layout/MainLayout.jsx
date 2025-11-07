import React from "react";
import { Outlet } from "react-router-dom";

import Footer from "../ComponentPage/Footer";
import Navbar from "../ComponentPage/Navbar";

const MainLayouts = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex-1">
       <Outlet/>
       </div>
          <Footer/>
          </div>
  );
};

export default MainLayouts;