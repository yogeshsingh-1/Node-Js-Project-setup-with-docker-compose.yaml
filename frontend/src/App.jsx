import React from "react";
import Login from "./components/Login";
import HomeLayout from "./layouts/HomeLayout";
import Register from "./components/Register";
import { Routes, Route } from "react-router-dom";
import AllUser from "./components/AllUser";
import Home from "./components/Home";
const App = () => {
  const role = localStorage.getItem("role") ?? "";
  return (
    <>
      <Routes>
        <Route path="/" element={<HomeLayout />}>
          <Route index element={<Home />}></Route>
          <Route path="/register" element={<Register />}></Route>
          <Route path="/login" element={<Login />}></Route>
          {role === "admin" && (
            <Route path="/allUser" element={<AllUser />}></Route>
          )}
        </Route>
      </Routes>
    </>
  );
};

export default App;
