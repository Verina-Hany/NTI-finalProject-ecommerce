const express = require('express');
const router = express.Router();
const u = require('../controllers/user.controller');
const { authenticate } = require('../middlewares/auth.middleware');

router.use(authenticate);

router.get('/addresses', u.getAddresses);
router.post('/addresses', u.addAddress);

module.exports = router;