const router = require('express').Router();
const controller = require('../controllers/testimonials.controller');

router.get('/', controller.getAll);

module.exports = router;
