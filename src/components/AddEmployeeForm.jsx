import React, { useState, useEffect } from "react";

// An array to define the form fields. This makes the form easily scalable.
const formFields = [
  { name: "name", label: "Full Name", type: "text", placeholder: "e.g., Jane Doe" },
  { name: "role", label: "Role", type: "text", placeholder: "e.g., Software Engineer" },
  { name: "department", label: "Department", type: "text", placeholder: "e.g., Technology" },
  { name: "salary", label: "Salary", type: "number", placeholder: "e.g., 90000" },
];

/**
 * A form for adding or editing an employee.
 * @param {object} props
 * @param {function} props.onSave - The function to call when the form is submitted.
 * @param {object|null} props.initialData - The employee data to pre-fill for editing.
 */
function AddEmployeeForm({ onSave, initialData }) {
  const [formState, setFormState] = useState(
    initialData || { name: "", role: "", department: "", salary: "" }
  );

  // This effect synchronizes the form state when the user edits a different employee.
  // It runs whenever the 'initialData' prop changes.
  useEffect(() => {
    if (initialData) {
      setFormState(initialData);
    } else {
      // If we are adding a new employee, reset the form
      setFormState({ name: "", role: "", department: "", salary: "" });
    }
  }, [initialData]);

  // A single, generic handler for all input changes
  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setFormState({
      ...formState,
      // Ensure salary is stored as a number, not a string
      [name]: type === "number" ? parseFloat(value) || 0 : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simple validation
    if (!formState.name || !formState.role || !formState.department) {
      alert("Please fill out all required fields.");
      return;
    }
    // Pass the form data up to the parent component
    onSave(formState);
  };

  return (
    // This component is designed to be inside a modal, so it doesn't need its own border/shadow.
    <div>
      <h2 className="text-xl font-bold text-gray-800 mb-6">
        {initialData ? "Edit Employee" : "Add New Employee"}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-5">
        {formFields.map((field) => (
          <div key={field.name}>
            <label
              htmlFor={field.name}
              className="block text-sm font-medium text-gray-700"
            >
              {field.label}
            </label>
            <input
              type={field.type}
              name={field.name}
              id={field.name}
              placeholder={field.placeholder}
              value={formState[field.name]}
              onChange={handleChange}
              min={field.type === "number" ? "0" : undefined}
              required
              className="mt-1 block w-full border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              // No 'rounded' class for sharp edges
            />
          </div>
        ))}

        <div className="pt-4">
          <button
            type="submit"
            className="w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
            // No 'rounded' class for sharp edges
          >
            {initialData ? "Save Changes" : "Create Employee"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddEmployeeForm;