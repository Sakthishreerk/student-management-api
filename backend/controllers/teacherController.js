
const Teacher = require('../models/teacher');

// Create Teacher
exports.createTeacher = async (req, res) => {
    try {
        const teacher = await Teacher.create(req.body);
        res.json(teacher);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get Teachers
exports.getTeachers = async (req, res) => {
    try {
        const teachers = await Teacher.find();
        res.json(teachers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update Teacher
exports.updateTeacher = async (req, res) => {
    try {
        const teacher = await Teacher.findByIdAndUpdate(
            req.params.id, req.body, { new: true }
        );
        res.json(teacher);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete Teacher
exports.deleteTeacher = async (req, res) => {
    try {
        const teacher = await Teacher.findByIdAndDelete(req.params.id);
        res.json(teacher);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
