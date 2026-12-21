
const Student = require('../models/Student');

// Create Student
exports.createStudent = async (req, res) => {
    try {
        const student = await Student.create(req.body);
        res.json(student);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Students
exports.getStudents = async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update Student
exports.updateStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id, req.body, { new: true }
        );
        res.json(student);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete Student
exports.deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);
        res.json(student);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
