const express = require('express');
const router = express.Router();
const c = require('../controllers/category.controller');       
const { authenticate } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware');
const admin = [authenticate, authorize('admin')];             

router.get('/', c.getCategories);                             
router.post('/', admin, c.addCategory);
router.get('/admin/all', admin, c.getAdminCategories);
router.post('/sub', admin, c.addSubCategory);
router.put('/sub/:slug', admin, c.updateSubCategory);
router.delete('/sub/:slug', admin, c.deleteSubCategory);
router.put('/:slug', admin, c.updateCategory);                
router.delete('/:slug', admin, c.deleteCategory);

module.exports = router;