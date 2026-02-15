import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { addEmployee, updateEmployee, getAllEmployees } from "../api";
import { toast } from "react-hot-toast";

const AddEmployee = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEdit = Boolean(id);

  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    salary: "",
    profileImage: null,
  });

  const [loading, setLoading] = useState(false);

  // Prefill form using GET ALL
  useEffect(() => {
    if (isEdit) {
      fetchEmployee();
    }
  }, [id]);

  const fetchEmployee = async () => {
    try {
      const res = await getAllEmployees("", 1, 1000);
      const emp = res.data.data.employees.find((e) => e._id === id);

      if (!emp) {
        toast.error("Employee not found");
        return;
      }

      setEmployee({
        name: emp.name,
        email: emp.email,
        phone: emp.phone,
        department: emp.department,
        salary: emp.salary,
        profileImage: null,
      });
    } catch (error) {
      toast.error("Failed to load employee");
    }
  };

  const handleChange = (e) => {
    if (e.target.name === "profileImage") {
      setEmployee({ ...employee, profileImage: e.target.files[0] });
    } else {
      setEmployee({ ...employee, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("name", employee.name);
      formData.append("phone", employee.phone);
      formData.append("department", employee.department);
      formData.append("salary", employee.salary);

      if (!isEdit) {
        formData.append("email", employee.email);
      }

      if (employee.profileImage) {
        formData.append("profileImage", employee.profileImage);
      }

      if (isEdit) {
        await updateEmployee(id, formData);
        toast.success("Employee updated successfully!");
      } else {
        await addEmployee(formData);
        toast.success("Employee added successfully!");
      }

      navigate("/employee");
    } catch (error) {
      toast.error(isEdit ? "Update failed" : "Add failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-8 relative">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          {isEdit ? "Update Employee" : "Add New Employee"}
        </h1>

        {/* Spinner Overlay */}
        {loading && (
          <div className="absolute inset-0 bg-white/70 flex items-center justify-center rounded-2xl z-10">
            <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-600 mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={employee.name}
              onChange={handleChange}
              placeholder="Name"
              required
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-600 mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={employee.email}
              onChange={handleChange}
              placeholder="Email"
              required
              disabled={isEdit}
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-600 mb-1">Phone</label>
            <input
              type="text"
              name="phone"
              value={employee.phone}
              onChange={handleChange}
              placeholder="Phone"
              required
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-600 mb-1">Department</label>
            <input
              type="text"
              name="department"
              value={employee.department}
              onChange={handleChange}
              placeholder="Department"
              required
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-600 mb-1">Salary</label>
            <input
              type="number"
              name="salary"
              value={employee.salary}
              onChange={handleChange}
              placeholder="Salary"
              required
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-600 mb-1">Profile Image</label>
            <input
              type="file"
              name="profileImage"
              accept="image/*"
              onChange={handleChange}
              className="w-full"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-lg font-semibold text-white transition
              ${loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"}`}
          >
            {loading
              ? isEdit
                ? "Updating Employee..."
                : "Adding Employee..."
              : isEdit
              ? "Update Employee"
              : "Add Employee"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddEmployee;
