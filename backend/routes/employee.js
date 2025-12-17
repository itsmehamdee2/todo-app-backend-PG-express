import express from "express";
import {
  getAllEmployees,
  createEmployees,
  getEmployees,
  deleteEmployees,
  updateEmployees,
} from "../controllers/employee.js";

const router = express.Router();

router.get("/", getAllEmployees);

router.post("/", createEmployees);

router.get("/:id", getEmployees);

router.delete("/:id", deleteEmployees);

router.put("/:id", updateEmployees);

export default router;
