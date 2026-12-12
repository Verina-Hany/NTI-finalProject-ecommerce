const express = require('express');
const router = express.Router();
const { signup, login } = require('../controllers/auth.controller');
const { authenticate } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware');

router.post('/signup', signup);
router.post('/login', login);
router.get('/admin-test', authenticate, authorize('admin'), (req, res) => {
    res.json({ message: `hello admin ${req.user.name}` });
});

module.exports = router;