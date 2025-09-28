import { employeesData } from "../data/employees";
import StatsDashboard from "../components/StatsDashboard";
import React from "react";

function Dashboard() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
      <StatsDashboard employees={employeesData} />
    </div>
  );
}

export default Dashboard;
