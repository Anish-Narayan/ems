// src/pages/Attendance.js

import React, { useState, useEffect } from "react";
import { collection, query, onSnapshot, addDoc, updateDoc, deleteDoc, doc } from "firebase/firestore";
import { db } from "../../firebase";

import { PlusIcon } from "@heroicons/react/24/solid";
import Modal from "../components/Modal";
import AttendanceTable from "../components/AttendanceTable";
import AddAttendanceForm from "../components/AddAttendanceForm";
import DateRangeFilter from "../components/DateRangeFilter"; // CHANGED: Import the new component

// Helper function to get the first day of the current month in YYYY-MM-DD format
const getFirstDayOfMonth = () => {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0];
};

// Helper function to get today's date in YYYY-MM-DD format
const getToday = () => new Date().toISOString().split('T')[0];

function Attendance() {
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // --- STATE CHANGE: From single date to range ---
  const [startDate, setStartDate] = useState(getFirstDayOfMonth()); // Default to start of month
  const [endDate, setEndDate] = useState(getToday()); // Default to today
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [recordToEdit, setRecordToEdit] = useState(null);

  // --- Firestore Data Fetching (No changes here) ---
  useEffect(() => {
    setIsLoading(true);
    const qRecords = query(collection(db, "attendance"));
    const unsubscribeAttendance = onSnapshot(qRecords, (querySnapshot) => {
      const records = [];
      querySnapshot.forEach((doc) => {
        records.push({ ...doc.data(), id: doc.id });
      });
      setAttendanceRecords(records);
      setIsLoading(false);
    }, (error) => {
      console.error("Error fetching attendance from Firestore: ", error);
      setIsLoading(false);
    });

    const qEmployees = query(collection(db, "employees"));
    const unsubscribeEmployees = onSnapshot(qEmployees, (querySnapshot) => {
        const employeesData = [];
        querySnapshot.forEach((doc) => {
            employeesData.push({ id: doc.id, ...doc.data() });
        });
        setEmployees(employeesData);
    });

    return () => {
      unsubscribeAttendance();
      unsubscribeEmployees();
    };
  }, []);

  // --- CRUD Handlers (No changes here) ---
  const handleAddClick = () => {
    setRecordToEdit(null);
    setIsModalOpen(true);
  };

  const handleEditClick = (record) => {
    setRecordToEdit(record);
    setIsModalOpen(true);
  };

  const handleDelete = async (recordId) => {
    if (window.confirm("Are you sure you want to delete this attendance record?")) {
      await deleteDoc(doc(db, "attendance", recordId));
    }
  };

  const handleSaveRecord = async (formData) => {
    const selectedEmployee = employees.find(e => e.id === formData.employeeId);
    if (!selectedEmployee) {
        alert("Error: Selected employee not found.");
        return;
    }
    const dataToSave = { ...formData, employeeName: selectedEmployee.name };
    try {
        if (recordToEdit) {
            await updateDoc(doc(db, "attendance", recordToEdit.id), dataToSave);
        } else {
            await addDoc(collection(db, "attendance"), dataToSave);
        }
        setIsModalOpen(false);
    } catch (error) {
        console.error("Error saving attendance record: ", error);
        alert("An error occurred while saving. Please try again.");
    }
  };

  // --- FILTERING LOGIC CHANGE ---
  const filteredRecords = attendanceRecords.filter((record) => {
    if (!startDate || !endDate) return true; // If dates aren't set, show all
    // String comparison works perfectly for YYYY-MM-DD format
    return record.date >= startDate && record.date <= endDate;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-800">Attendance Management</h1>
        <button
          onClick={handleAddClick}
          className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 text-sm font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
        >
          <PlusIcon className="h-5 w-5" />
          Add Record
        </button>
      </div>

      {/* Control Panel for Filters */}
      <div className="bg-white border border-gray-200 shadow-sm p-4 rounded-lg">
        {/* CHANGED: Use the new range filter component */}
        <DateRangeFilter
            startDate={startDate}
            setStartDate={setStartDate}
            endDate={endDate}
            setEndDate={setEndDate}
        />
      </div>

      {/* The main data table */}
      {isLoading ? (
        <div className="text-center py-10">Loading attendance records...</div>
      ) : (
        <AttendanceTable
          records={filteredRecords}
          onEdit={handleEditClick}
          onDelete={handleDelete}
        />
      )}

      {/* Modal for Adding/Editing Records */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <AddAttendanceForm
          onSave={handleSaveRecord}
          onClose={() => setIsModalOpen(false)}
          initialData={recordToEdit}
          employees={employees}
        />
      </Modal>
    </div>
  );
}

export default Attendance;