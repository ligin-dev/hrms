import mongoose from "mongoose";
import Employee from "../models/employees.models.js";
export const createEmployee = async (req, res) => {
  try {
    const { name, email, phone, salary, designation } = req.body;
    // Validation part
    let tempErrors = {};
    if (!name) {
      tempErrors.name = "This name field is required";
    }
    if (!email) {
      tempErrors.email = "This email field is required";
    }
    if (!phone) {
      tempErrors.phone = "This phone field is required";
    }
    if (!salary) {
      tempErrors.salary = "This salary field is required";
    }
    if (!designation) {
      tempErrors.designation = "This designation field is required";
    }
    if (Object.keys(tempErrors).length > 0) {
      return res.status(400).json({
        success: false,
        message: tempErrors,
      });
    }
    // Creation part
    const newEmployee = await Employee.create(req.body);
    return res.status(201).json({
      success: true,
      message: "Employee created successfully!",
      data: newEmployee,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Create portion
export const getAllEmployees = async (req, res) => {
  try {
    const response = await Employee.find();
    return res.status(200).json({
      status: true,
      message: "Employees Data fetched successfully!",
      data: response,
    });
  } catch (error) {
    console.log("Employess Data fetched failed");
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

// Employeee update portion
export const updateEmployee = async (req, res) => {
  const id = req.params.id;
  try {
    const { name, email, phone, salary, designation } = req.body || {};
    // Validation part
    let tempErrors = {};
    if (!name) {
      tempErrors.name = "This name field is required";
    }
    if (!email) {
      tempErrors.email = "This email field is required";
    }
    if (!phone) {
      tempErrors.phone = "This phone field is required";
    }
    if (!salary) {
      tempErrors.salary = "This salary field is required";
    }
    if (!designation) {
      tempErrors.designation = "This designation field is required";
    }
    if (Object.keys(tempErrors).length > 0) {
      return res.status(400).json({
        success: false,
        message: tempErrors,
      });
    }
    const editEmployee = await Employee.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });
    return res.status(200).json({
      status: 200,
      message: "Employee Data updated successfully",
      data: editEmployee,
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};
