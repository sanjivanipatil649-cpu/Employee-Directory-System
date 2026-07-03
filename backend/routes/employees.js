/*import express from "express";
//import Employee from "../model/employees.js";
import { getEmployees } from "../controllers/employeeController.js";

const router = express.Router();

// Logger Middleware
router.use((req, res, next) => {
  console.log(`${req.method} ${req.originalUrl} ${new Date().toISOString()}`);
  next();
});

// ================= GET ALL =================
router.get("/", async (req, res) => {
  try {
    const { department } = req.query;

    let employees;

    if (department) {
      employees = await Employee.find({ department });
    } else {
      employees = await Employee.find();
    }

    res.json(employees);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================= SEARCH =================
router.get("/search", async (req, res) => {
  try {
    const { name } = req.query;

    const employees = await Employee.find({
      name: {
        $regex: name,
        $options: "i",
      },
    });

    res.json(employees);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================= GET BY ID =================
router.get("/:id", async (req, res) => {
  try {

    const employee = await Employee.findById(req.params.id);

    if (!employee) {
      return res.status(404).json({
        error: "Employee not found",
      });
    }

    res.json(employee);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================= CREATE =================
router.post("/", async (req, res) => {
  try {

    const { name, role, department, isActive } = req.body;

    if (!name || !department) {
      return res.status(400).json({
        error: "Name and Department are required",
      });
    }

    const employee = new Employee({
      name,
      role,
      department,
      isActive,
      createdAt: new Date(),
    });

    await employee.save();

    res.status(201).json(employee);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================= UPDATE (PUT) =================
router.put("/:id", async (req, res) => {
  try {

    const { name, role, department, isActive } = req.body;

    const employee = await Employee.findById(req.params.id);

    if (!employee) {
      return res.status(404).json({
        error: "Employee not found",
      });
    }

    employee.name = name;
    employee.role = role;
    employee.department = department;
    employee.isActive = isActive;

    await employee.save();

    res.json(employee);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================= PATCH =================
router.patch("/:id", async (req, res) => {
  try {

    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!employee) {
      return res.status(404).json({
        error: "Employee not found",
      });
    }

    res.json(employee);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================= DELETE =================
router.delete("/:id", async (req, res) => {
  try {

    const employee = await Employee.findByIdAndDelete(req.params.id);

    if (!employee) {
      return res.status(404).json({
        error: "Employee not found",
      });
    }

    res.json({
      message: "Employee deleted successfully",
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;*/


import express from "express";
import {
  getEmployees,
  searchEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  patchEmployee,
  deleteEmployee,
} from "../controllers/employeeController.js";

const router = express.Router();

// Logger Middleware
router.use((req, res, next) => {
  console.log(`${req.method} ${req.originalUrl} ${new Date().toISOString()}`);
  next();
});

// GET All Employees
router.get("/", getEmployees);

// Search Employee
router.get("/search", searchEmployees);

// Get Employee By ID
router.get("/:id", getEmployeeById);

// Create Employee
router.post("/", createEmployee);

// Update Employee
router.put("/:id", updateEmployee);

// Patch Employee
router.patch("/:id", patchEmployee);

// Delete Employee
router.delete("/:id", deleteEmployee);

export default router;