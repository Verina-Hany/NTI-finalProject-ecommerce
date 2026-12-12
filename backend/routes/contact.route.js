const express = require('express');
const router = express.Router();
const c = require('../controllers/contact.controller');
const { authenticate } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware');
const admin = [authenticate, authorize('admin')];

router.post('/', c.sendMessage);                                
router.get('/', admin, c.getMessages);
router.put('/:id/seen', admin, c.markSeen);

module.exports = router;