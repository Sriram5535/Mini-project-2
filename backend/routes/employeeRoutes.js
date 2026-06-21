const express = require('express');
const router = express.Router();
const {
  createEmployee,
  getEmployees,
  getEmployee,
  updateEmployee,
  deleteEmployee,
} = require('../controllers/employeeController');
const { validateEmployee } = require('../middleware/validation');

router.route('/')
  .post(validateEmployee, createEmployee)
  .get(getEmployees);

router.route('/:id')
  .get(getEmployee)
  .put(validateEmployee, updateEmployee)
  .delete(deleteEmployee);

module.exports = router;
