import React from "react";
import {
  UsersIcon,
  BanknotesIcon,
  ArrowUpCircleIcon,
  BuildingOfficeIcon,
} from "@heroicons/react/24/outline";

// A small helper function to format currency
const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
};

function StatsDashboard({ employees }) {
  // --- Data Calculations ---
  // Handle the edge case of no employees to prevent errors
  const totalEmployees = employees.length;

  const avgSalary =
    totalEmployees > 0
      ? employees.reduce((sum, e) => sum + e.salary, 0) / totalEmployees
      : 0;

  const highestSalary =
    totalEmployees > 0
      ? Math.max(...employees.map((e) => e.salary))
      : 0;

  // Assumes your employee object has a 'department' property
  const uniqueDepartments =
    totalEmployees > 0
      ? new Set(employees.map((e) => e.department)).size
      : 0;

  // --- Stat Card Configuration ---
  // Using an array makes the component easy to update and reorder
  const stats = [
    {
      name: "Total Employees",
      value: totalEmployees,
      icon: UsersIcon,
    },
    {
      name: "Average Salary",
value: new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
}).format(avgSalary),
      icon: BanknotesIcon,
    },
    {
      name: "Highest Salary",
      value: new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
      }).format(highestSalary),
      icon: ArrowUpCircleIcon,
    },
    {
      name: "Departments",
      value: uniqueDepartments,
      icon: BuildingOfficeIcon,
    },
  ];

  return (
    <div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className="bg-white border border-gray-200 shadow-sm p-5" // Sharp edges: No 'rounded-*' class
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
                  {stat.name}
                </h3>
                <p className="mt-1 text-3xl font-bold text-gray-800">
                  {stat.value}
                </p>
              </div>
              <div className="flex-shrink-0">
                <stat.icon
                  className="h-8 w-8 text-gray-400"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StatsDashboard;