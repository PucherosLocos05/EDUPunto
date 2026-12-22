const express = require('express');
const { authorize, LOGGED_USER } = require('../../middlewares/auth');
const controller = require('../../controllers/notification.controller');

const router = express.Router();

router.param("notificationId", controller.load);

router.route("/").post(authorize(LOGGED_USER), controller.create);
router.route("/:notificationId/send-promo").post(authorize(LOGGED_USER), controller.send_promo);
router.route("/:notificationId/accept-promo").post(authorize(LOGGED_USER), controller.accept_promo);

module.exports = router;
