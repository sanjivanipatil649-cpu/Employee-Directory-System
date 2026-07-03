import { useState, useEffect } from "react";
import "../style/AddEmployeeform.css";

function AddEmployee({
  onAdd,
  onUpdate,
  editingEmployee,

  
}) {
  const [employee, setEmployee] = useState({
    name: "",
    role: "",
    department: "IT",
    isActive: true,
  });

  // Fill form when Edit button is clicked
  useEffect(() => {
    if (editingEmployee) {
      setEmployee({
        ...editingEmployee,
      });
    }
  }, [editingEmployee]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setEmployee((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingEmployee) {
      onUpdate(employee);
    } else {
      onAdd(employee);
    }

    // Clear form after submit
    setEmployee({
      name: "",
      role: "",
      department: "IT",
      isActive: true,
    });
  };

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h2>
        {editingEmployee ? "Edit Employee" : "Add Employee"}
      </h2>

      <input
        type="text"
        name="name"
        placeholder="Employee Name"
        value={employee.name}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="role"
        placeholder="Role"
        value={employee.role}
        onChange={handleChange}
        required
      />

      <select
        name="department"
        value={employee.department}
        onChange={handleChange}
      >
        <option value="IT">IT</option>
        <option value="HR">HR</option>
        <option value="Engineering">Engineering</option>
        <option value="Finance">Finance</option>
      </select>

      <label>
        <input
          type="checkbox"
          name="isActive"
          checked={employee.isActive}
          onChange={handleChange}
        />
        Active Employee
      </label>

      <button type="submit">
        {editingEmployee ? "Update Employee" : "Add Employee"}
      </button>
    </form>
  );
}

export default AddEmployee;