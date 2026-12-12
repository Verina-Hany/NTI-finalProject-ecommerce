const express = require('express');
const router = express.Router();
const p = require('../controllers/product.controller');
const { authenticate } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware');
const admin = [authenticate, authorize('admin')];
const upload = require('../middlewares/upload.middleware');

router.get('/', p.getProducts);
router.get('/admin/list', admin, p.getAdminProducts);       // must be before /:slug
router.get('/:slug', p.getProduct);
router.post('/', admin, upload.single('img'), p.addProduct);
router.put('/:slug', admin, upload.single('img'), p.updateProduct);
router.delete('/:slug', admin, p.deleteProduct);

module.exports = router;