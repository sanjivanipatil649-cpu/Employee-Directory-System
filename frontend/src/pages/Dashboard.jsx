import { useState, useEffect } from "react";
import "../App.css";
import Sidebar from "../component/Sidebar";
import Navbar from "../component/Navbar";
import Footer from "../component/Footer";
import Card from "../component/Card";
//import AddEmployee from "../component/AddEmployee";
import DepartmentFilter from "../component/DepartmentFilter";
import Counter from "../component/Counter";

import { useLocation } from "react-router-dom";

//import login from "./pages/Login";
//import Register from "./pages/Register";


/*import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Result from "./pages/Result";*/
import {
  getEmployees,
 // addEmployee,
  deleteEmployee,
 // updateEmployee,
 // searchEmployee,
  //filterByDepartment,
} from "../services/employeeApi";
//import { Router } from "express";

/*const cardArray = [
  {
    id: 1,
    name: "Sanjivani",
    role: "Frontend Developer",
    department: "IT",
    isActive: true,
  },
  {
    id: 2,
    name: "Raj",
    role: "Engineering",
    department: "HR",
    isActive: false,
  },
  {
    id: 3,
    name: "Priya",
    role: "Backend Developer",
    department: "Software",
    isActive: true,
  },
  {
    id: 4,
    name: "Pushkar",
    role: "Developer",
    department: "IT",
  },
  {
    id: 5,
    name: "Swarup",
    role: "Manager",
    department: "HR",
  },
];*/


function Dashboard() {
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("");
  const location = useLocation();

  // State
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
 // const [ setEditingEmployee] = useState(null);

  // Fetch data from API
  /*useEffect(() => {
    fetch("http://localhost:3000/employees")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch employees");
        }
        return response.json();
      })
      .then((data) => {
        setEmployees(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load");
        setLoading(false);
      });
  }, []);
  */
 /*useEffect(() => {
  async function loadEmployees() {
    try {
      const data = await getEmployees();
      setEmployees(data);
    } catch (err) {
      setError("Failed to load employees");
    } finally {
      setLoading(false);
    }
  }

  loadEmployees();
}, []);*/

useEffect(() => {

  loadEmployees();

}, [location]);

const loadEmployees = async () => {
  try {
    setLoading(true);

    const data = await getEmployees();

    setEmployees(data);

  } catch (err) {

    setError("Failed to load employees");

  } finally {

    setLoading(false);

  }
};

  // Search filter
  const filteredEmployees = employees.filter((employee) => {
  const matchName = employee.name
    .toLowerCase()
    .includes(query.toLowerCase());

  const matchDepartment =
    department === "" ||
    employee.department === department;

  return matchName && matchDepartment;
});

  // Loading state
  if (loading) {
    return <h2>Loading...</h2>;
  }

  // Error state
  if (error) {
    return <h2>{error}</h2>;
  }

/* const handleAdd = async (employee) => {
  try {
    const newEmployee = await addEmployee(employee);

    setEmployees((prev) => [...prev, newEmployee]);
  } catch (err) {
    setError("Failed to add employee");
  }
};*/


const handleDelete = async (id) => {
  try {
    await deleteEmployee(id);

    setEmployees((prev) =>
      prev.filter((emp) => emp._id !== id)
    );
  } catch {
    setError("Delete failed");
  }
};
/*const handleUpdate = async (employee) => {
  try {
    const updatedEmployee = await updateEmployee(employee._id, employee);

    setEmployees((prev) =>
      prev.map((emp) =>
        emp._id === updatedEmployee._id ? updatedEmployee : emp
      )
    );

    setEditingEmployee(null);
  } catch {
    setError("Update failed");
  }
};*/

  return (
    <>
      
      <Navbar /> 

      <div className="layout">
        <Sidebar />

        <div className="Dashboard-container">
          <h1>Welcome to React</h1>

          <p> Employees Imformation.</p>
        
              <br />

          <div className="top-section">
          <div className="search-section">

  <div >
    <input
            type="text"
            placeholder="Search employee..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <br />
          <br />
          <DepartmentFilter
            value={department}
                    onChange={setDepartment}/>

          <br />
          <br />
    <Counter totalEmployees={employees.length} />

    <div className="employee-header">
      <div>
        <h2>Employee List</h2>
        <p>List of all employees.</p>
      </div>

      <div className="employee-count">
        <h3>Total Employees</h3>
        <h1>{employees.length}</h1>
      </div>
    </div>
   </div> 
  </div>
   
</div>
          
          <br />
        
          <div className="cards">
            {filteredEmployees.length === 0 ? (
              <p>No employees found</p>
            ) : (
              filteredEmployees.map((e) => (
                <Card
                  key={e._id}
                      {...e}
                 // onEdit={() => setEditingEmployee(e)}
                  onDelete={() => handleDelete(e._id)}/>
              ))
            )}
          </div>
        </div>
      </div>
          
      <Footer />
      
      </>
    
  );
}

export default Dashboard;