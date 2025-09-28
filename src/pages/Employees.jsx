// src/pages/Employees.js

import React, { useState, useEffect } from "react";
import { collection, query, onSnapshot, addDoc, updateDoc, deleteDoc, doc } from "firebase/firestore";
import { db } from "../../firebase";

import { PlusIcon } from "@heroicons/react/24/solid";
import EmployeeTable from "../components/EmployeeTable";
import SearchBar from "../components/SearchBar";
import FilterDropdown from "../components/FilterDropdown";
import AddEmployeeForm from "../components/AddEmployeeForm";
import Modal from "../components/Modal";
import StatsDashboard from "../components/StatsDashboard"; // 1. Import the new component

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [employeeToEdit, setEmployeeToEdit] = useState(null);
  
  // --- Firestore Data Fetching (No changes needed here) ---
  useEffect(() => {
    const q = query(collection(db, "employees"));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const employeesData = [];
      querySnapshot.forEach((doc) => {
        employeesData.push({ ...doc.data(), id: doc.id });
      });
      setEmployees(employeesData);
      setIsLoading(false);
    }, (error) => {
        console.error("Error fetching employees from Firestore: ", error);
        setIsLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // --- CRUD Handlers (No changes needed here) ---
  const handleAddClick = () => {
    setEmployeeToEdit(null);
    setIsModalOpen(true);
  };
  const handleEditClick = (employee) => {
    setEmployeeToEdit(employee);
    setIsModalOpen(true);
  };
  const handleDelete = async (employeeId) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      const employeeDocRef = doc(db, "employees", employeeId);
      await deleteDoc(employeeDocRef);
    }
  };
  const handleSaveEmployee = async (formData) => {
    if (employeeToEdit) {
      const employeeDocRef = doc(db, "employees", employeeToEdit.id);
      await updateDoc(employeeDocRef, formData);
    } else {
      await addDoc(collection(db, "employees"), formData);
    }
    setIsModalOpen(false);
  };

  // --- Filtering Logic (No changes needed here) ---
  const filteredEmployees = employees.filter((e) => {
    const matchesSearch = e.name.toLowerCase().includes(search.toLowerCase());
    const matchesDept = department === "All" || e.department === department;
    return matchesSearch && matchesDept;
  });

  return (
    <div className="space-y-6">
      {/* 2. Render the component and pass the 'employees' state to it */}
      <StatsDashboard employees={employees} />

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
      {isLoading ? (
        <div className="text-center py-10">Loading employees...</div>
      ) : (
        <EmployeeTable
          employees={filteredEmployees}
          onEdit={handleEditClick}
          onDelete={handleDelete}
        />
      )}

      {/* Modal for Adding/Editing Employees */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <AddEmployeeForm
          onSave={handleSaveEmployee}
          initialData={employeeToEdit}
        />
      </Modal>
    </div>
  );
}

export default Employees; 