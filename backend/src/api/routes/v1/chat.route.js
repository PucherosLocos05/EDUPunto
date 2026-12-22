const express = require('express');
const validate = require('express-validation');
const controller = require('../../controllers/chat.controller');
const { authorize, LOGGED_USER } = require('../../middlewares/auth');

const router = express.Router();

router.param('chatId', controller.load);

router
  .route('/')
  .get(authorize(LOGGED_USER), controller.list)

router
  .route('/:chatId')
  .put(authorize(LOGGED_USER), controller.update)

router
  .route('/:chatId/confirm')
  .put(authorize(LOGGED_USER), controller.confirm)

router
  .route('/:chatId/decline')
  .put(authorize(LOGGED_USER), controller.decline)

router
  .route('/:chatId/update-date')
  .put(authorize(LOGGED_USER), controller.updateDate)

router
  .route('/:chatId')
  .get(authorize(LOGGED_USER), controller.get);

router
  .route('/:chatId/block')
  .put(authorize(LOGGED_USER), controller.block);

router
  .route('/:chatId')
  .delete(authorize(LOGGED_USER), controller.remove);

module.exports = router;
