import React from "react";
import Navbar from "../components/Navbar";
import Login from "../components/Login";
import { Outlet } from "react-router-dom";

const HomeLayout = () => {
  return (
    <>
      <div className="w-full h-screen">
        <Navbar />
        <Outlet />
      </div>
    </>
  );
};

export default HomeLayout;
