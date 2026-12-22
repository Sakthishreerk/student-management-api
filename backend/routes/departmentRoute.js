const express = require('express');
const router = express.Router();

const departmentController = require('../controllers/departmentController');
const authMiddleware = require('../middleware/authMiddleware');

// Protect all department routes
router.use(authMiddleware);

router.post('/', departmentController.createDepartment);
router.get('/', departmentController.getDepartment);
router.put('/:id', departmentController.updateDepartment);
router.delete('/:id', departmentController.deleteDepartment);

module.exports = router;