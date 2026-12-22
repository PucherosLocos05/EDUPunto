const express = require("express");
const validate = require("express-validation");
const controller = require("../../controllers/user.controller");
const { authorize, ADMIN, LOGGED_USER } = require("../../middlewares/auth");
const {
  listUsers,
  createUser,
  replaceUser,
  updateUser,
} = require("../../validations/user.validation");
const multer = require("multer");

const router = express.Router();

//@@@@ move to endpoint
const multerMemoryStorage = multer.memoryStorage();
const upload = multer({
    storage: multerMemoryStorage
});

router.param("userId", controller.load);

router
  .route("/")
  .get(validate(listUsers), controller.list)
  .post(validate(createUser), controller.create);

router.route("/profile").get(authorize(), controller.loggedIn);

router
  .route("/:userId")
  .get(controller.get)
  .put(authorize(LOGGED_USER), validate(replaceUser), controller.replace)
  .patch(authorize(LOGGED_USER), validate(updateUser), controller.update)
  .delete(authorize(LOGGED_USER), controller.remove);

router
  .route("/:userId/update-password")
  .put(authorize(LOGGED_USER), controller.update_password);

router
  .route("/:userId/status")
  .get(controller.status_asesor);

router
  .route('/profile/upload-file')
  .post(upload.single('file'), controller.uploadFile);

router
  .route('/profile/upload-certification')
  .post(upload.single('file'), controller.uploadFile);

module.exports = router;
