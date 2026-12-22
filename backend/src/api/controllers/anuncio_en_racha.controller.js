const httpStatus = require("http-status");
const Anuncio = require("../models/anuncios.model");
const AnuncioEnRacha = require("../models/anuncios_racha.model");
const Report = require("../models/report.model");
const anuncioController = require("./anuncio.controller");
const moment = require('moment-timezone')

/*
 * |--------------------------------------------------------------------------
 * | Funciones usadas para el controlador
 * |--------------------------------------------------------------------------
 */
exports.load = async (req, res, next, id) => {
  try {
    const anuncio = await AnuncioEnRacha.findById(id);
    req.locals = { anuncio };
    return next();
  } catch (error) {
    return next(error);
  }
};

exports.update_en_racha_home = async () => {
  const today = moment();
  const usersWith4Reports = await Report.aggregate([
    { $group: { _id: "$userReportId", count: { $sum: 1 } } },
    { $match: { count: { $gte: 4 } } },
    { $project: { _id: 1 } }
  ])
  const idsBlockedUsers = usersWith4Reports.map(el => el._id);
  const idsAnunciosProfesoresStatusRecomendados = await anuncioController.getProfesoresStatusSuperAsesor();
  await AnuncioEnRacha
    .updateMany({ in_home: true }, { $set: { in_home: false } })

  const anuncios = await Anuncio.find({ _id: { $in: idsAnunciosProfesoresStatusRecomendados } })
  for (let anuncio of anuncios) {
    await AnuncioEnRacha.create({
      anuncio: anuncio._id,
      user: anuncio.userId,
      start_at: today.startOf('day').toDate(),
      end_at: today.endOf('day').toDate()
    })
  }

  const anunciosEnRacha = await AnuncioEnRacha.aggregate([
    {
      $match: {
        user: { $nin: idsBlockedUsers },
        start_at: { $lte: new Date() },
        end_at: { $gte: new Date() }
      }
    },
    { $sample: { size: 5 } }
  ])

  await AnuncioEnRacha
    .updateMany(
      { _id: { $in: anunciosEnRacha.map(el => el._id) } },
      { $set: { in_home: true } }
    )
}

/*
 * |--------------------------------------------------------------------------
 * | Funciones usadas para las rutas
 * |--------------------------------------------------------------------------
 */
