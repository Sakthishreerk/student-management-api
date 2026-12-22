const express = require('express');
const router = express.Router();

const teacherController = require('../controllers/teacherController');
const authMiddleware = require('../middleware/authMiddleware');

// Protect all teacher routes
router.use(authMiddleware);

router.post('/', teacherController.createTeacher);
router.get('/', teacherController.getTeachers);
router.put('/:id', teacherController.updateTeacher);
router.delete('/:id', teacherController.deleteTeacher);

module.exports = router;