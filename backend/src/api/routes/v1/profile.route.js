const express = require("express");
const validate = require("express-validation");
const controller = require("../../controllers/profile.controller");
const { authorize, LOGGED_USER } = require("../../middlewares/auth");

const router = express.Router();

router.param("profileId", controller.load);

router.route("/").post(controller.create);

router.route("/:profileId/stats").get(authorize(LOGGED_USER), controller.stats);

router
  .route("/:profileId")
  .get(authorize(LOGGED_USER), controller.get)
  .put(controller.update)
  .patch(controller.update);

module.exports = router;
