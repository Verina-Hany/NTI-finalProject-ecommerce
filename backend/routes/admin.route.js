const express = require('express');
const router = express.Router();
const a = require('../controllers/admin.controller');
const { authenticate } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware');

router.get('/dashboard', authenticate, authorize('admin'), a.getDashboard);
router.get('/sales', authenticate, authorize('admin'), a.getSalesReport);

module.exports = router;