const express = require("express");
const router = express.Router();

const { createStudent, getStudents, getStudentById, updateStudent, deleteStudent } = require("../controllers/students.controllers");

router.post("/create-student", createStudent);
router.get("/get-students", getStudents);
router.get("/get-student/:id", getStudentById);
router.put("/update-student/:id", updateStudent);
router.delete("/delete-student/:id", deleteStudent);

module.exports = router;