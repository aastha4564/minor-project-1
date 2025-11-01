const Student = require("../models/Student");

// POST: Add student
const addStudent = async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.status(201).json({ message: "Student added successfully!", student });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// GET: Get all students
const getStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.status(200).json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { addStudent, getStudents };