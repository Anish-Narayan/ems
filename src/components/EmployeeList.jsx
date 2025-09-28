import React, { useState } from "react";
import EmployeeCard from "./EmployeeCard";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

// Props now include 'setEmployees' to allow this component to modify the master list
function EmployeeList({ employees, setEmployees }) {
  const [searchTerm, setSearchTerm] = useState("");
  
  // A simple edit handler - in a real app, this would open a modal form
  const handleEdit = (employeeToEdit) => {
    // For now, we'll use a simple prompt. A modal is the ideal solution.
    const newName = prompt("Enter new name:", employeeToEdit.name);
    if (newName) {
      const updatedEmployees = employees.map((emp) =>
        emp.id === employeeToEdit.id ? { ...emp, name: newName } : emp
      );
      setEmployees(updatedEmployees);
    }
  };

  // A delete handler with a confirmation step
  const handleDelete = (employeeId) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      const updatedEmployees = employees.filter((emp) => emp.id !== employeeId);
      setEmployees(updatedEmployees);
    }
  };
  
  // Filter employees based on the search term (name or role)
  const filteredEmployees = employees.filter(
    (emp) =>
      emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.position.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white border border-gray-200 shadow-sm p-6">
      {/* Header with Title and Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4 sm:mb-0">
          Employee Directory
        </h2>
        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" aria-hidden="true" />
          </div>
          <input
            type="text"
            placeholder="Search by name or role..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full sm:w-64 border-gray-300 pl-10 focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
          />
        </div>
      </div>

      {/* Grid or Empty State */}
      {filteredEmployees.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredEmployees.map((emp) => (
            <EmployeeCard
              key={emp.id}
              employee={emp}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <h3 className="text-lg font-medium text-gray-800">
            No Employees Found
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            {searchTerm 
              ? "Try adjusting your search." 
              : "Add a new employee to see them here."}
          </p>
        </div>
      )}
    </div>
  );
}

export default EmployeeList;