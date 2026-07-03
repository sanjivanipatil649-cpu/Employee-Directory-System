import Employee from "../model/employees.js";

// ================= GET ALL =================
export const getEmployees = async (req, res) => {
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
};

// ================= SEARCH =================
export const searchEmployees = async (req, res) => {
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
};

// ================= GET BY ID =================
export const getEmployeeById = async (req, res) => {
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
};

// ================= CREATE =================
export const createEmployee = async (req, res) => {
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
};

// ================= UPDATE =================
export const updateEmployee = async (req, res) => {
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
};

// ================= PATCH =================
export const patchEmployee = async (req, res) => {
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
};

// ================= DELETE =================
export const deleteEmployee = async (req, res) => {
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
};