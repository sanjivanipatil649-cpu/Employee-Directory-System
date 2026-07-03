import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import employeeRoutes from "./routes/employees.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/employeeDB")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// Routes
app.use("/employees", employeeRoutes);

// Home Route
app.get("/", (req, res) => {
  res.json({
    message: "Employee API Running",
  });
});


// 404 Route
app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
  });
});

// Start Server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});