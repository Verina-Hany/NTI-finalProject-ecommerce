const express = require('express');
const router = express.Router();
const c = require('../controllers/cart.controller');
const { authenticate } = require('../middlewares/auth.middleware');

router.use(authenticate);
router.get('/', c.getMyCart);
router.post('/items', c.addToCart);
router.put('/items/:productId', c.updateQty);
router.delete('/items/:productId', c.removeItem);
router.post('/merge', c.mergeCart);

module.exports = router;