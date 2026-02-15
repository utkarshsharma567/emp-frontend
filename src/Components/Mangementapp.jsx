import React from "react";
import EmployeeTable from "./EmployeeTable"; // <-- Make sure the path is correct
import { getAllEmployees } from "../api";
import { Link } from "react-router-dom";
import { deleteEmployee as deleteEmployeeApi } from "../api"; // rename import
import { toast } from "react-hot-toast";

import { useEffect, useState } from "react";

const Mangementapp = () => {
  const [deleteEmployee, setDeleteEmployee] = useState(null);
  const [employees, setEmployees] = useState({
    employees: [],
    pagination: {
      totalEmployees: 0,
      currentPage: 1,
      totalPages: 1,
      pageSize: 5,
    },
  });

  const fetchEmployees = async (search = "", page = 1, limit = 5) => {
    try {
      const response = await getAllEmployees(search, page, limit); //yai function API se employee data ko fetch karega aur usko state me set karega
      // console.log("Fetched Employees:", response);
      setEmployees(response.data.data); // Assuming the API response has a 'data' field with the employee list

      console.log("Employees state updated:", employees);
    } catch (error) {
      console.error("Error fetching employees:", error);
    }
  };
  useEffect(() => {
    if (employees.employees.length === 0) {
      console.warn("No employees received from API");
    } else {
      console.log("Employees loaded:", employees.employees);
    }
  }, [employees]);

  useEffect(() => {
    fetchEmployees();
  }, []);



const handleDeleteEmployee = async (employee) => {
  if (!window.confirm(`Are you sure you want to delete ${employee.name}?`)) return;

  try {
    await deleteEmployeeApi(employee._id); // call the API function
    setEmployees((prev) => ({
      ...prev,
      employees: prev.employees.filter((e) => e._id !== employee._id),
      pagination: {
        ...prev.pagination,
        totalEmployees: prev.pagination.totalEmployees - 1,
      },
    }));

    toast.success("Employee deleted successfully!");
  } catch {
    toast.error("Failed to delete employee");
  }
};

const handleSearch = (e)=>{
  const searchTerm = e.target.value;
  fetchEmployees(searchTerm, 1, employees.pagination.pageSize); // Always reset to page 1 on new search
}

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Employee Management
        </h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
          <Link to="/addemployee">+ Add Employee</Link>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="text-gray-500">Total Employees</h2>
          <p className="text-3xl font-bold text-green-500">
            {employees.pagination.totalEmployees}
          </p>{" "}
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="text-gray-500">Departments</h2>
          <p className="text-3xl font-bold text-blue-600">
            {
              [...new Set(employees.employees.map((emp) => emp.department))]
                .length
            }
          </p>{" "}
        </div>

        {/* Search Employee */}
        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="text-gray-500 mb-3">Search Employee</h2>
          <div className="relative">
            <input
              type="text"
              onChange={handleSearch}
              placeholder="Search by name, email..."
              className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {/* Search Icon */}
            <svg
              className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-4.35-4.35m1.85-5.65a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Employee Table */}
      <div>
        <EmployeeTable
        handleDeleteEmployee={handleDeleteEmployee}
         fetchEmployees={fetchEmployees}
          employees={employees.employees}
          pagination={employees.pagination}
        />{" "}
        {/* <-- Correct usage */}
      </div>
    </div>
  );
};

export default Mangementapp;
