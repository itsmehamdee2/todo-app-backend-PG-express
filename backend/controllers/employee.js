import { query } from "../utils/connectToDB.js";
import {
  createEmployeeQuery,
  createEmployeeTableQuery,
  createRoleQuery,
  deleteEmployeeQuery,
  getAllEmployeesQuery,
  getEmployeeQuery,
  updateEmployeeQuery,
} from "../utils/sqlQuery.js";
import { createError } from "../utils/error.js";

export async function getAllEmployees(req, res, next) {
  try {
    const response = await query(`SELECT to_regclass('employee_details')`);
    console.log(response);
    if (!response.rows[0].to_regclass) {
      await query(createRoleQuery);
      await query(createEmployeeTableQuery);
    }
    const { rows } = await query(getAllEmployeesQuery);
    res.status(200).json(rows);
  } catch (error) {
    console.log(error.message);
    return next(createError(400, "Couldnt get employee details!"));
  }
}

export async function createEmployees(req, res, next) {
  try {
    const { name, email, age, role, salary } = req.body;
    if (!name || !email || !age || !role || !salary) {
      return res.status(400).json({ error: "Missing Fields" });
    }
    const data = await query(createEmployeeQuery, [
      name,
      email,
      age,
      role,
      salary,
    ]);
    res.status(201).json(data.rows[0]);
  } catch (error) {
    console.log(error.message);
    return next(
      createError(400, `Couldnt create employee details! ${error.message}`)
    );
  }
}

export async function getEmployees(req, res, next) {
  try {
    const id = req.params.id;
    const data = await query(getEmployeeQuery, [id]);
    if (!data.rows.length) {
      return next(createError(404, "Employee not found"));
    }
    res.status(200).json(data.rows[0]);
    console.log(data);
    //console.log(id);
  } catch (error) {
    console.log(error.message);
    return next(
      createError(400, `Couldnt get employee details~ ${error.message}`)
    );
  }
}
export async function deleteEmployees(req, res, next) {
  try {
    //return next(createError(400, `Random error for testing ${error.message}`));

    const id = req.params.id;
    const data = await query(deleteEmployeeQuery, [id]);
    // const data = await query(deleteEmployeeQuery);

    console.log(data);
    if (!data.rowCount) {
      return next(createError(400, "Employee not found"));
    }
    res.status(200).json({ message: "Employee deleted successfully" });
  } catch (error) {
    console.log(error.message);
    return next(
      createError(400, `Couldnt delete the employee details ${error.message}`)
    );
  }
}
export async function updateEmployees(req, res, next) {
  try {
    const { id } = req.params;
    const { name, email, age, role, salary } = req.body;
    const result = await query(updateEmployeeQuery, [
      name,
      email,
      age,
      role,
      salary,
      id,
    ]);
    if (result.rowCount === 0) {
      return res.status(400).json({ error: "Employee not found" });
    }
    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.log(error.message);
    return next(
      createError(400, `Couldnt update the employee details ${error.message}`)
    );
  }
}
