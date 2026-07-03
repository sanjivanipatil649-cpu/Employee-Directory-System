import Navbar from "../component/Navbar";
import Sidebar from "../component/Sidebar";
import Footer from "../component/Footer";
import AddEmployeeForm from "../component/AddEmployee";

import { addEmployee } from "../services/employeeApi";
import { useNavigate } from "react-router-dom";
import "../App.css";

function AddEmployee() {
  const navigate = useNavigate();

  const handleAdd = async (employee) => {
    try {
      await addEmployee(employee);

      alert("Employee Added Successfully");
      navigate("/dashboard");
    } catch (error) {
      alert("Failed to Add Employee");
    }
  };

  return (
    <>
      <Navbar />

      <div className="layout">
        <Sidebar />

        <div className="Dashboard-container">
          <h1>Add Employee</h1>
          <p>Fill in the employee details below.</p>

          <AddEmployeeForm
            onAdd={handleAdd}
            editingEmployee={null}
          />
        </div>
      </div>

      <Footer />
    </>
  );
}

export default AddEmployee;