import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Mangementapp from "./Components/Mangementapp";
import EmployeeDetails from "./Components/EmployeeDetails";
import AddEmployee from "./Components/AddEmployee";
import { Toaster } from "react-hot-toast";

const App = () => {
  return (
    <div>
      <Routes>
        {/* This tells React Router to automatically /employee route pe bhej deta hai. */}
        <Route path="/" element={<Navigate to="employee" />} />
        <Route path="/employee" element={<Mangementapp />} />{" "}
        {/*Mangementapp component render*/}
        <Route path="/employee/:id" element={<EmployeeDetails />} />
        <Route path="/addemployee" element={<AddEmployee />} />
        <Route path="/employee/edit/:id" element={<AddEmployee />} />
      </Routes>
      <Toaster />
    </div>
  );
};

export default App;
