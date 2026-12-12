const express = require('express');
const router = express.Router();
const o = require('../controllers/order.controller');
const { authenticate } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware');
const admin = authorize('admin');

router.use(authenticate);

router.post('/', o.checkout);
router.get('/my', o.getMyOrders);
router.put('/:id/cancel', o.cancelMyOrder);

router.get('/', admin, o.getAllOrders);                         
router.put('/:id/status', admin, o.updateStatus);

module.exports = router;