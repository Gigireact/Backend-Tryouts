const Student = require("../models/students.models");



// CREATE STUDENT

const createStudent = async (req, res) => {
  const { name, age, email, phone, address, course, institution } = req.body;

  try {
    const student = new Student({
      name,
      age,
      email,
      phone,
      address,
      course,
      institution,
    });

    await student.save();

    return res.status(201).json({
      message: "Student created successfully",
      student,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};


// GET ALL STUDENTS

const getStudents = async (req, res) => {
  try {
    const students = await Student.find();

    return res.status(200).json({
      message: "Students fetched successfully",
      students,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};


// GET ONE STUDENT BY ID

const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    return res.status(200).json({
      message: "Student fetched successfully",
      student,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};


// GET STUDENT BY NAME

const getStudentByName = async (req, res) => {
  const { name } = req.query;

  try {
    const students = await Student.find({ name });

    return res.status(200).json({
      message: "Student(s) fetched successfully",
      students,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};


// UPDATE STUDENT

const updateStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    return res.status(200).json({
      message: "Student updated successfully",
      student,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};


// DELETE STUDENT

const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      message: "Student deleted successfully",
      student,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

module.exports = {
  createStudent,
  getStudents,
  getStudentById,
  getStudentByName,
  updateStudent,
  deleteStudent,
};
