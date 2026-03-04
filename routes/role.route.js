const express = require('express');
const router = express.Router();
const roleController = require('../controllers/role.controller');

// CRUD routes
router.get('/', roleController.getAllRoles);
router.get('/:id', roleController.getRoleById);
router.post('/', roleController.createRole);
router.put('/:id', roleController.updateRole);
router.delete('/:id', roleController.deleteRole);

// Special route: lấy tất cả users trong role
router.get('/:id/users', roleController.getUsersByRole);

module.exports = router;
