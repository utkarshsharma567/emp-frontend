import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchEmployee } from "../api";
import { HiOutlineMail, HiOutlinePhone } from "react-icons/hi";
import { BsCurrencyRupee } from "react-icons/bs";

const EmployeeDetails = () => {
  const [empDetails, setEmpDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { id } = useParams();

  useEffect(() => {
    const fetchEmployeeDetails = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await fetchEmployee(id);
        console.log("API Response:", response);

        if (response.data && response.data.data) {
          setEmpDetails(response.data.data);
        } else if (response.data) {
          setEmpDetails(response.data);
        } else {
          setError("Employee not found");
        }
      } catch (err) {
        console.error("Error fetching employee:", err);
        setError("Failed to fetch employee details");
      } finally {
        setLoading(false);
      }
    };
    fetchEmployeeDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500 text-lg">Loading employee details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500 text-lg">{error}</p>
      </div>
    );
  }

  const {
    profileImage = "https://i.pravatar.cc/300",
    name = "N/A",
    department = "N/A",
    email = "N/A",
    phone = "N/A",
    salary = 0,
    createdAt,
    updatedAt,
  } = empDetails;

  const formatDate = (dateString) =>
    dateString
      ? new Date(dateString).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        })
      : "N/A";

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-2xl rounded-2xl w-full max-w-lg overflow-hidden">
        {/* Gradient Header */}
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-8 flex flex-col items-center">
          <img
            src={profileImage}
            alt={name}
            className="w-40 h-40 rounded-full border-4 border-white shadow-lg object-cover"
          />
          <h2 className="mt-4 text-3xl font-bold text-white">{name}</h2>
          <p className="text-white/80 text-lg">{department}</p>
        </div>

        {/* Employee Info */}
        <div className="p-8 space-y-5">
          <div className="flex items-center gap-3 text-gray-700">
            <HiOutlineMail className="w-6 h-6 text-blue-500" />
            <span>{email}</span>
          </div>
          <div className="flex items-center gap-3 text-gray-700">
            <HiOutlinePhone className="w-6 h-6 text-green-500" />
            <span>{phone}</span>
          </div>
          <div className="flex items-center gap-3 text-gray-700">
            <BsCurrencyRupee className="w-6 h-6 text-yellow-500" />
            <span>{salary}</span>
          </div>
          <div className="flex justify-between text-gray-500 text-sm">
            <span>Created At:</span>
            <span>{formatDate(createdAt)}</span>
          </div>
          <div className="flex justify-between text-gray-500 text-sm">
            <span>Updated At:</span>
            <span>{formatDate(updatedAt)}</span>
          </div>
        </div>

        {/* Action Buttons */}
          <Link to="/employee" className="flex justify-center gap-6 pb-8">
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-medium shadow-md">
            Back
          </button>
         
        </Link>
      </div>
    </div>
  );
};

export default EmployeeDetails;
