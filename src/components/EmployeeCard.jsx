import React from "react";

// Helper function to format currency, consistent with the StatsDashboard
const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
};

// The props now include onEdit and onDelete handlers for interactivity
function EmployeeCard({ employee, onEdit, onDelete }) {
  // Generate initials for a simple, clean avatar
  const initials = employee.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

  return (
    <div className="bg-white border border-gray-200 shadow-sm flex flex-col">
      {/* Card Body */}
      <div className="p-5 flex-grow">
        {/* Header: Avatar and Name/Role */}
        <div className="flex items-center mb-4">
          <div className="flex-shrink-0 h-12 w-12 flex items-center justify-center bg-blue-100 text-blue-600 font-bold text-lg">
            {initials}
          </div>
          <div className="ml-4">
            <h3 className="text-lg font-bold text-gray-900">{employee.name}</h3>
            <p className="text-sm text-blue-600 font-medium">{employee.position}</p>
          </div>
        </div>

        {/* Details Section */}
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">Department</span>
            <span className="font-medium text-gray-800">{employee.department}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Salary</span>
            <span className="font-medium text-gray-800">
              {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(employee.salary)}
            </span>
          </div>
        </div>
      </div>

      {/* Card Footer with Actions */}
      <div className="border-t border-gray-200 bg-gray-50 px-5 py-3">
        <div className="flex justify-end space-x-3">
          <button
            onClick={() => onEdit(employee)}
            className="text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors duration-150"
          >
            Edit
          </button>
          <button
            onClick={() => onDelete(employee.id)}
            className="text-sm font-medium text-gray-700 hover:text-red-600 transition-colors duration-150"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default EmployeeCard;