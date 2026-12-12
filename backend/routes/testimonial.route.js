const express = require('express');
const router = express.Router();
const t = require('../controllers/testimonial.controller');
const { authenticate } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware');
const admin = [authenticate, authorize('admin')];

router.get('/product/:productId', t.getForProduct);  
router.post('/', authenticate, t.addTestimonial);               
router.get('/', admin, t.getAll);
router.put('/:id/status', admin, t.updateStatus);

module.exports = router;