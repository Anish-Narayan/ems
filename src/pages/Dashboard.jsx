// src/pages/Dashboard.js (or wherever this file is located)

import React, { useState, useEffect } from "react";
import { collection, query, onSnapshot } from "firebase/firestore";
import { db } from "../../firebase"; // Adjust path if necessary
import StatsDashboard from "../components/StatsDashboard";

function Dashboard() {
  // State to hold the live employee data
  const [employees, setEmployees] = useState([]);
  // State to handle the initial loading period
  const [isLoading, setIsLoading] = useState(true);

  // useEffect hook to fetch data from Firestore when the component mounts
  useEffect(() => {
    const q = query(collection(db, "employees"));

    // onSnapshot creates a real-time listener
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const employeesData = [];
      querySnapshot.forEach((doc) => {
        employeesData.push({ ...doc.data(), id: doc.id });
      });
      
      setEmployees(employeesData); // Update state with live data
      setIsLoading(false); // Set loading to false once data is fetched
    }, (error) => {
        console.error("Error fetching dashboard data: ", error);
        setIsLoading(false);
    });

    // Cleanup: unsubscribe from the listener when the component unmounts
    return () => unsubscribe();
  }, []); // The empty array ensures this effect runs only once

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
      
      {/* Conditionally render a loading message or the dashboard */}
      {isLoading ? (
        <div className="text-gray-500">Loading dashboard stats...</div>
      ) : (
        // Pass the live 'employees' state to the StatsDashboard
        <StatsDashboard employees={employees} />
      )}
    </div>
  );
}

export default Dashboard;