const express = require('express');
const validate = require('express-validation');
const controller = require('../../controllers/report.controller');
const { authorize, LOGGED_USER } = require('../../middlewares/auth');

const router = express.Router();

router.param('reportId', controller.load);

router
  .route('/')
  .post(authorize(LOGGED_USER), controller.create);
router
  .route('/can-report')
  .post(authorize(LOGGED_USER), controller.can_report);

module.exports = router;
