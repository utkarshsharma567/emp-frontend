import React from "react";
import { Link } from "react-router-dom";
import { FaStreetView } from "react-icons/fa";
import { CiEdit } from "react-icons/ci";
import { MdDeleteOutline } from "react-icons/md";

const EmployeeTable = ({
  employees,
  pagination,
  fetchEmployees,
  handleDeleteEmployee
}) => {
  const { currentPage, totalPages } = pagination;

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  const handlePageChange = (page) => {
    fetchEmployees("", page, 5);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      handlePageChange(currentPage + 1);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      handlePageChange(currentPage - 1);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      <table className="w-full text-left">
        <thead className="bg-gray-200 text-gray-700">
          <tr>
            <th className="p-4">Employee</th>
            <th className="p-4">Email</th>
            <th className="p-4">Phone</th>
            <th className="p-4">Department</th>
            <th className="p-4">Salary</th>
            <th className="p-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp._id} className="border-b hover:bg-gray-50 transition">
              <td className="p-4 font-medium">{emp.name}</td>
              <td className="p-4">{emp.email}</td>
              <td className="p-4">{emp.phone}</td>
              <td className="p-4">
                <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm">
                  {emp.department}
                </span>
              </td>
              <td className="p-4 font-medium">₹{emp.salary}</td>
              <td className="p-4 flex space-x-3">
                <Link
                  to={`/employee/${emp._id}`}
                  className="text-blue-600 hover:text-blue-800"
                >
                  <FaStreetView size={20} />
                </Link>
                <Link
                  to={`/employee/edit/${emp._id}`}
                  className="text-indigo-600 hover:text-indigo-800"
                >
                  <CiEdit size={20} />
                </Link>
                <button onClick={() =>handleDeleteEmployee(emp)} // You need to implement this function
                 className="text-red-600 hover:text-red-800 cursor-pointer">
                  <MdDeleteOutline size={20} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="flex items-center justify-between px-6 py-4 border-t bg-gray-50">
        <p className="text-sm text-gray-600">
          Page <span className="font-medium">{currentPage}</span> of{" "}
          <span className="font-medium">{totalPages}</span>
        </p>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrevPage}
            disabled={currentPage === 1}
            className="px-3 py-1 rounded-lg border text-gray-600 hover:bg-gray-100"
          >
            Prev
          </button>

          {pageNumbers.map((number) => (
            <button
              key={number}
              onClick={() => handlePageChange(number)} //yai page number click hone par us page ke data ko fetch karega
              className={`px-3 py-1 rounded-lg text-white transition ${
                currentPage === number
                  ? "bg-blue-700"
                  : "bg-blue-400 hover:bg-blue-700"
              }`}
            >
              {number}
            </button>
          ))}

          <button
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
            className="px-3 py-1 rounded-lg border text-gray-600 hover:bg-gray-100"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmployeeTable;
