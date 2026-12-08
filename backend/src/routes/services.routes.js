const router = require('express').Router();
const controller = require('../controllers/services.controller');

router.get('/', controller.getAll);

module.exports = router;
