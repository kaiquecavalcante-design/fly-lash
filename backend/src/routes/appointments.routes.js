const router = require('express').Router();
const controller = require('../controllers/appointments.controller');

router.post('/', controller.create);
router.get('/', controller.getAll);

module.exports = router;
