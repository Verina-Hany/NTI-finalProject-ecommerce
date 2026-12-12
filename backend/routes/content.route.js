const express = require('express');
const router = express.Router();
const c = require('../controllers/content.controller');
const { authenticate } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware');
const admin = [authenticate, authorize('admin')];

router.get('/faq', c.getFaqs);
router.post('/faq', admin, c.addFaq);
router.put('/faq/:id', admin, c.updateFaq);
router.delete('/faq/:id', admin, c.deleteFaq);

router.get('/page/:slug', c.getPage);
router.put('/page/:slug', admin, c.savePage);

router.get('/social', c.getSocial);
router.put('/social', admin, c.saveSocial);

module.exports = router;