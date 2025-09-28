import React from "react";

function FilterDropdown({ department, setDepartment, employees }) {
  const departments = ["All", ...new Set(employees.map(e => e.department))];
  return (
    <select
      value={department}
      onChange={(e) => setDepartment(e.target.value)}
      className="block w-full border-gray-300 focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
    >
      {departments.map(dept => <option key={dept} value={dept}>{dept}</option>)}
    </select>
  );
}
export default FilterDropdown;