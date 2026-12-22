const express = require("express");
const validate = require("express-validation");
const controller = require("../../controllers/anuncio.controller");
const { authorize, LOGGED_USER } = require("../../middlewares/auth");
const { createAnuncio } = require("../../validations/anuncios.validation");
const multer = require("multer");

const router = express.Router();

router.param("anuncioId", controller.load);

//@@@@ move to endpoint
const multerMemoryStorage = multer.memoryStorage();
const upload = multer({
  storage: multerMemoryStorage,
});

router.route("/").post(validate(createAnuncio), controller.create);

router.route("/:anuncioId/add-comment").post(controller.add_comment);

router.route("/list").get(authorize(LOGGED_USER), controller.list);

router.route("/en-racha").get(authorize(LOGGED_USER), controller.en_racha);
router.route("/en-racha-home").get(authorize(LOGGED_USER), controller.en_racha_home);

router.route("/recomendados").get(authorize(LOGGED_USER), controller.anuncios_recomendados);

router.route("/:anuncioId").get(authorize(LOGGED_USER), controller.get);

router.route("/:anuncioId/analytics").get(authorize(LOGGED_USER), controller.impacto);

router.route("/:anuncioId/graphs").post(authorize(LOGGED_USER), controller.grap_impacto);

router.route("/:anuncioId").put(controller.update);

router.route("/:anuncioId").patch(controller.update);

router.route("/:anuncioId").delete(controller.delete);

router.route("/upload-file").post(upload.single("file"), controller.uploadFile);

module.exports = router;
