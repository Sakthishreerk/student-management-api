const express = require('express');
const router = express.Router();

const courseController = require('../controllers/courseController');
const authMiddleware = require('../middleware/authMiddleware');


router.use(authMiddleware);

router.post('/', courseController.createCourse);
router.get('/', courseController.getCourses);
router.put('/:id', courseController.updateCourse);
router.delete('/:id', courseController.deleteCourse);

module.exports = router;