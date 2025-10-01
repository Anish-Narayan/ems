// src/components/AddAttendanceForm.js

import React, { useState, useEffect } from "react";

const initialFormState = {
    employeeId: "",
    date: new Date().toISOString().split('T')[0],
    clockIn: "",
    clockOut: "",
    status: "Present",
};

function AddAttendanceForm({ onSave, onClose, initialData, employees }) {
  const [formData, setFormData] = useState(initialFormState);

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData(initialFormState);
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.employeeId || !formData.date || !formData.status) {
        alert("Please fill in Employee, Date, and Status.");
        return;
    }
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">{initialData ? "Edit Attendance Record" : "Add New Attendance Record"}</h2>
      
      {/* Employee Dropdown */}
      <div>
        <label htmlFor="employeeId" className="block text-sm font-medium text-gray-700">Employee</label>
          <select id="employeeId" name="employeeId" value={formData.employeeId} onChange={handleChange} required className="mt-1 block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md">
            <option value="" disabled>Select an employee</option>
            {employees.map(emp => (
                <option key={emp.id} value={emp.id}>{emp.name}</option>
            ))}
        </select>
      </div>

      {/* Date Input */}
      <div>
        <label htmlFor="date" className="block text-sm font-medium text-gray-700">Date</label>
        <input type="date" name="date" id="date" value={formData.date} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 px-2.5 py-1.5 rounded-md shadow-sm sm:text-sm"/>
      </div>

      {/* Status Dropdown */}
       <div>
        <label htmlFor="status" className="block text-sm font-medium text-gray-700">Status</label>
        <select id="status" name="status" value={formData.status} onChange={handleChange} required className="mt-1 block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md">
            <option>Present</option>
            <option>Absent</option>
            <option>On Leave</option>
        </select>
      </div>

      {/* Clock In/Out (Only show if status is 'Present') */}
      {formData.status === 'Present' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
                <label htmlFor="clockIn" className="block text-sm font-medium text-gray-700">Clock In</label>
                <input type="time" name="clockIn" id="clockIn" value={formData.clockIn} onChange={handleChange} className="mt-1 block w-full border border-gray-300 px-2.5 py-1.5 rounded-md shadow-sm sm:text-sm"/>
            </div>
            <div>
                <label htmlFor="clockOut" className="block text-sm font-medium text-gray-700">Clock Out</label>
                <input type="time" name="clockOut" id="clockOut" value={formData.clockOut} onChange={handleChange} className="mt-1 block w-full border border-gray-300 px-2.5 py-1.5 rounded-md shadow-sm sm:text-sm"/>
            </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex justify-end gap-4 pt-4">
        <button type="button" onClick={onClose} className="bg-white py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none">
          Cancel
        </button>
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 text-sm font-medium rounded-md hover:bg-blue-700 focus:outline-none">
          {initialData ? "Update Record" : "Save Record"}
        </button>
      </div>
    </form>
  );
}

export default AddAttendanceForm;