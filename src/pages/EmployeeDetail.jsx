// src/pages/EmployeeDetail.js

import React, { useState, useEffect, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { doc, getDoc, collection, query, where, onSnapshot, orderBy } from "firebase/firestore";
import { db } from "../../firebase";

import { ArrowLeftIcon, UserCircleIcon, CalendarIcon, CurrencyDollarIcon, BriefcaseIcon } from "@heroicons/react/24/outline";
import DateRangeFilter from "../components/DateRangeFilter";
import AttendanceTable from "../components/AttendanceTable";

// Helper to get the start of the year
const getFirstDayOfYear = () => {
    const now = new Date();
    return new Date(now.getFullYear(), 0, 1).toISOString().split('T')[0];
};
const getToday = () => new Date().toISOString().split('T')[0];

function EmployeeDetail() {
    const { employeeId } = useParams();
    const [employee, setEmployee] = useState(null);
    const [attendanceRecords, setAttendanceRecords] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    // State for the attendance report date range filter
    const [startDate, setStartDate] = useState(getFirstDayOfYear());
    const [endDate, setEndDate] = useState(getToday());

    useEffect(() => {
        setIsLoading(true);
        setError(null);

        // 1. Fetch Employee Details
        const fetchEmployeeData = async () => {
            const docRef = doc(db, "employees", employeeId);
            const docSnap = await getDoc(docRef);

            if (docSnap.exists()) {
                setEmployee({ id: docSnap.id, ...docSnap.data() });
            } else {
                setError("Employee not found.");
            }
            setIsLoading(false);
        };
        
        fetchEmployeeData();

        // 2. Set up a real-time listener for Attendance Records
        const q = query(
            collection(db, "attendance"), 
            where("employeeId", "==", employeeId),
            orderBy("date", "desc") // Show most recent first
        );

        const unsubscribe = onSnapshot(q, (querySnapshot) => {
            const records = [];
            querySnapshot.forEach((doc) => {
                records.push({ ...doc.data(), id: doc.id });
            });
            setAttendanceRecords(records);
        }, (err) => {
            console.error("Error fetching attendance: ", err);
            setError("Could not load attendance data.");
        });

        // Cleanup listener on unmount
        return () => unsubscribe();
    }, [employeeId]);
    
    // Filter records based on the selected date range
    const filteredRecords = attendanceRecords.filter((record) => {
        if (!startDate || !endDate) return true;
        return record.date >= startDate && record.date <= endDate;
    });

    // Calculate attendance stats based on the filtered records
    const stats = useMemo(() => {
        return filteredRecords.reduce((acc, record) => {
                if (record.status === "Present") acc.present++;
                if (record.status === "Absent") acc.absent++;
                if (record.status === "On Leave") acc.onLeave++;
                return acc;
            }, { present: 0, absent: 0, onLeave: 0 }
        );
    }, [filteredRecords]);

    if (isLoading) return <div className="text-center py-10">Loading employee details...</div>;
    if (error) return <div className="text-center py-10 text-red-500">{error}</div>;

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div>
                <Link to="/employees" className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 mb-4">
                    <ArrowLeftIcon className="h-4 w-4" />
                    Back to All Employees
                </Link>
                <h1 className="text-3xl font-bold text-gray-800">
                    {employee ? employee.name : "Employee Profile"}
                </h1>
            </div>

            {/* Employee Details Card */}
            {employee && (
                <div className="bg-white border border-gray-200 shadow-sm rounded-lg p-6">
                    <h2 className="text-xl font-semibold text-gray-700 mb-4">Personal Information</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                        <div className="flex items-center gap-3"><UserCircleIcon className="h-6 w-6 text-gray-400" /> <div><span className="font-medium">Name:</span> {employee.name}</div></div>
                        <div className="flex items-center gap-3"><BriefcaseIcon className="h-6 w-6 text-gray-400" /> <div><span className="font-medium">Department:</span> {employee.department}</div></div>
                        <div className="flex items-center gap-3"><CalendarIcon className="h-6 w-6 text-gray-400" /> <div><span className="font-medium">Job Title:</span> {employee.title}</div></div>
                        <div className="flex items-center gap-3"><CurrencyDollarIcon className="h-6 w-6 text-gray-400" /> <div><span className="font-medium">Salary:</span> ${Number(employee.salary).toLocaleString()}</div></div>
                    </div>
                </div>
            )}

            {/* Attendance Report Section */}
            <div className="bg-white border border-gray-200 shadow-sm rounded-lg p-6 space-y-4">
                <h2 className="text-xl font-semibold text-gray-700">Attendance Report</h2>
                <DateRangeFilter startDate={startDate} setStartDate={setStartDate} endDate={endDate} setEndDate={setEndDate} />
                
                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                    <div className="bg-green-50 p-4 rounded-lg text-center"><div className="text-3xl font-bold text-green-600">{stats.present}</div><div className="text-sm text-green-700">Days Present</div></div>
                    <div className="bg-red-50 p-4 rounded-lg text-center"><div className="text-3xl font-bold text-red-600">{stats.absent}</div><div className="text-sm text-red-700">Days Absent</div></div>
                    <div className="bg-yellow-50 p-4 rounded-lg text-center"><div className="text-3xl font-bold text-yellow-600">{stats.onLeave}</div><div className="text-sm text-yellow-700">Days On Leave</div></div>
                </div>
                
                {/* Attendance Table */}
                <div className="pt-2">
                    <AttendanceTable 
                        records={filteredRecords} 
                        onEdit={() => alert("Editing is not available from this view.")} // Disable actions
                        onDelete={() => alert("Deleting is not available from this view.")}
                    />
                </div>
            </div>
        </div>
    );
}

export default EmployeeDetail;