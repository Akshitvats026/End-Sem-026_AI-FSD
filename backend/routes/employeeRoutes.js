const express = require("express");
const router = express.Router();
const {
  createEmployee,
  getEmployees,
  searchEmployees,
  updateEmployee,
  deleteEmployee,
} = require("../controllers/employeeController");
const { protect } = require("../middleware/authMiddleware");

// All routes are protected
router.use(protect);

router.route("/").post(createEmployee).get(getEmployees);
router.get("/search", searchEmployees);
router.route("/:id").put(updateEmployee).delete(deleteEmployee);

module.exports = router;
