import { useEffect, useState } from "react";
import Navbar from "../component/Navbar";
import Sidebar from "../component/Sidebar";
import Footer from "../component/Footer";
import { getEmployees } from "../services/employeeApi";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
  CartesianGrid,
} from "recharts";

import "../style/Reports.css";

const COLORS = ["#4F46E5", "#EF4444"];

function Reports() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    try {
      const data = await getEmployees();
      setEmployees(data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h2>Loading Reports...</h2>;
  }

  // Summary
  const totalEmployees = employees.length;

  const activeEmployees = employees.filter(
    (e) => e.isActive
  ).length;

  const inactiveEmployees = employees.filter(
    (e) => !e.isActive
  ).length;

  // Department Chart
  const departmentData = [
    {
      department: "IT",
      total: employees.filter(
        (e) => e.department === "IT"
      ).length,
    },
    {
      department: "HR",
      total: employees.filter(
        (e) => e.department === "HR"
      ).length,
    },
    {
      department: "Engineering",
      total: employees.filter(
        (e) => e.department === "Engineering"
      ).length,
    },
    {
      department: "Finance",
      total: employees.filter(
        (e) => e.department === "Finance"
      ).length,
    },
  ];

  // Pie Chart
  const statusData = [
    {
      name: "Active",
      value: activeEmployees,
    },
    {
      name: "Inactive",
      value: inactiveEmployees,
    },
  ];

  // Line Chart (Employees Added)
  const monthlyData = {};

  employees.forEach((emp) => {
    const date = new Date(emp.createdAt);

    const month = date.toLocaleString("default", {
      month: "short",
    });

    monthlyData[month] = (monthlyData[month] || 0) + 1;
  });

  const lineData = Object.keys(monthlyData).map((month) => ({
    month,
    employees: monthlyData[month],
  }));

  return (
    <>
      <Navbar />

      <div className="layout">
        <Sidebar />

        <div className="Dashboard-container">

          <h1>Employee Reports</h1>

          <p>Employee Analytics Dashboard</p>

          {/* Cards */}

          <div className="report-cards">

            <div className="report-card">
              <h2>{totalEmployees}</h2>
              <p>Total Employees</p>
            </div>

            <div className="report-card">
              <h2>{activeEmployees}</h2>
              <p>Active Employees</p>
            </div>

            <div className="report-card">
              <h2>{inactiveEmployees}</h2>
              <p>Inactive Employees</p>
            </div>

          </div>

          {/* Charts */}

          <div className="charts">

            <div className="chart-box">

              <h3>Employees by Department</h3>

              <ResponsiveContainer
                width="100%"
                height={300}
              >

                <BarChart data={departmentData}>

                  <XAxis dataKey="department" />

                  <YAxis />

                  <Tooltip />

                  <Bar
                    dataKey="total"
                    fill="#4F46E5"
                  />

                </BarChart>

              </ResponsiveContainer>

            </div>

            <div className="chart-box">

              <h3>Employee Status</h3>

              <ResponsiveContainer
                width="100%"
                height={300}
              >

                <PieChart>

                  <Pie
                    data={statusData}
                    dataKey="value"
                    outerRadius={100}
                    label
                  >
                    {statusData.map((entry, index) => (
                      <Cell
                        key={index}
                        fill={COLORS[index]}
                      />
                    ))}
                  </Pie>

                  <Tooltip />

                  <Legend />

                </PieChart>

              </ResponsiveContainer>

            </div>

          </div>

          {/* Line Chart */}

          <div className="chart-box">

            <h3>Employee Growth</h3>

            <ResponsiveContainer
              width="100%"
              height={300}
            >

              <LineChart data={lineData}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="month" />

                <YAxis />

                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="employees"
                  stroke="#10B981"
                  strokeWidth={3}
                />

              </LineChart>

            </ResponsiveContainer>

          </div>

          {/* Table */}

          <div className="table-box">

            <h2>Employee Details</h2>

            <table>

              <thead>

                <tr>

                  <th>Name</th>

                  <th>Role</th>

                  <th>Department</th>

                  <th>Status</th>

                </tr>

              </thead>

              <tbody>

                {employees.map((emp) => (

                  <tr key={emp._id}>

                    <td>{emp.name}</td>

                    <td>{emp.role}</td>

                    <td>{emp.department}</td>

                    <td>
                      {emp.isActive
                        ? "Active"
                        : "Inactive"}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

      <Footer />

    </>
  );
}

export default Reports;