import express from "express";
import {
  createEmployee,
  getAllEmployees,
  updateEmployee
} from "../controllers/employees.control.js";
const router = express.Router();

// Employees route
router.post("/", createEmployee);
router.get("/", getAllEmployees);
router.put("/:id", updateEmployee);
export default router;
