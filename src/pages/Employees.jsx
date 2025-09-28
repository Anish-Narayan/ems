import React, { useState } from "react";
import { PlusIcon } from "@heroicons/react/24/solid";

// Import your data and components
import { employeesData } from "../data/employees"; // Make sure this path is correct
import EmployeeTable from "../components/EmployeeTable";
import SearchBar from "../components/SearchBar";
import FilterDropdown from "../components/FilterDropdown";
import AddEmployeeForm from "../components/AddEmployeeForm"; // Use the enhanced form
import Modal from "../components/Modal";

function Employees() {
  const [employees, setEmployees] = useState(employeesData);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");

  // State for controlling the Add/Edit modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [employeeToEdit, setEmployeeToEdit] = useState(null);

  // --- Handlers for CRUD operations ---
  const handleAddClick = () => {
    setEmployeeToEdit(null); // Ensure form is for adding, not editing
    setIsModalOpen(true);
  };

  const handleEditClick = (employee) => {
    setEmployeeToEdit(employee);
    setIsModalOpen(true);
  };

  const handleDelete = (employeeId) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      setEmployees(employees.filter((emp) => emp.id !== employeeId));
    }
  };

  const handleSaveEmployee = (formData) => {
    if (employeeToEdit) {
      // This is an update
      setEmployees(
        employees.map((emp) => (emp.id === employeeToEdit.id ? { ...emp, ...formData } : emp))
      );
    } else {
      // This is a new employee
      const newEmployee = { ...formData, id: Date.now() }; // Simple unique ID
      setEmployees([...employees, newEmployee]);
    }
    setIsModalOpen(false); // Close the modal on save
  };

  // --- Filtering Logic ---
  const filteredEmployees = employees.filter((e) => {
    const matchesSearch = e.name.toLowerCase().includes(search.toLowerCase());
    const matchesDept = department === "All" || e.department === department;
    return matchesSearch && matchesDept;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-800">Employee Management</h1>
        <button
          onClick={handleAddClick}
          className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 text-sm font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
        >
          <PlusIcon className="h-5 w-5" />
          Add Employee
        </button>
      </div>

      {/* Control Panel for Filters and Search */}
      <div className="bg-white border border-gray-200 shadow-sm p-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <SearchBar search={search} setSearch={setSearch} />
          <FilterDropdown
            department={department}
            setDepartment={setDepartment}
            employees={employees}
          />
        </div>
      </div>

      {/* The main data table */}
      <EmployeeTable
        employees={filteredEmployees}
        onEdit={handleEditClick}
        onDelete={handleDelete}
      />

      {/* Modal for Adding/Editing Employees */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <AddEmployeeForm
          addEmployee={handleSaveEmployee} // The form's submit function is now our save handler
          initialData={employeeToEdit} // Pass existing data to pre-fill the form for editing
        />
      </Modal>
    </div>
  );
}

export default Employees;