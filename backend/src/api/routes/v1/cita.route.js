const express = require('express');
const validate = require('express-validation');
const controller = require('../../controllers/cita.controller');
const { authorize, LOGGED_USER } = require('../../middlewares/auth');

const router = express.Router();

router.param('citaId', controller.load);

router
  .route('/')
  .get(authorize(), controller.list);

router
  .route('/')
  .post(authorize(LOGGED_USER), controller.create);

router
  .route('/:citaId')
  .get(controller.get);

router
  .route('/:citaId')
  .put(controller.update);

module.exports = router;
