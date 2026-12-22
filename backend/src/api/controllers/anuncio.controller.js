const httpStatus = require("http-status");
const Anuncio = require("../models/anuncios.model");
const AnuncioEnRacha = require("../models/anuncios_racha.model");
const User = require("../models/user.model");
const Report = require("../models/report.model");
const Cita = require("../models/cita.model");
const Profile = require("../models/profile.model");
const Searches = require("../models/searches.model");
const mongoose = require("mongoose");
const moment = require('moment-timezone')
const userController = require('./user.controller')
moment.tz.setDefault('America/Mexico_City');

/*
 * |--------------------------------------------------------------------------
 * | Funciones usadas para el controlador
 * |--------------------------------------------------------------------------
 */
exports.load = async (req, res, next, id) => {
  try {
    const anuncio = await Anuncio.findById(id);
    req.locals = { anuncio };
    return next();
  } catch (error) {
    return next(error);
  }
};

function getDateRange(startDate, endDate) {
  var dates = [];
  var currentDate = new Date(startDate);
  endDate = new Date(endDate);

  while (currentDate <= endDate) {
    dates.push(new Date(currentDate));
    currentDate.setDate(currentDate.getDate() + 1);
  }

  return dates;
}

/*
 * Build query for anuncios search
 */
exports.buildQuery = (params) => {
  return Object.keys(params).map((key) => {
    const condition = {};

    if (typeof params[key] === "object") {
      Object.assign(condition, { [key]: params[key] });
    } else {
      if (key !== "precio") {
        Object.assign(condition, { [key]: { $eq: params[key] } });
      } else {
        const precio = parseInt(params[key]);
        if (precio > 0) {
          Object.assign(condition, { [key]: { $gte: precio } });
        }
      }
    }

    return condition;
  });
}

/**
 * Guarda la busquedas realizadas por usuario para 
 * profesores recomendados
 */
exports.saveSearchForProfesoresRecomendadosModule = async (anuncios, params, userId) => {
  if (Object.keys(params).length > 0) {
    const anunciosIds = [];
    let limit = anuncios.length;

    if (limit < 2) {
      return;
    }

    /** Evitar duplicados */
    let anunciosInSearch = [];
    const lastSearches = await Searches
      .find({ user: userId })
      .limit(3)
      .sort({ _id: -1 });
    for (let i = 0; i < lastSearches.length; i++) {
      const data = lastSearches[i].anuncios
      if (anunciosInSearch.length > 0) {
        anunciosInSearch = anunciosInSearch.concat(data)
      } else {
        anunciosInSearch = data
      }
    }

    let searchInsert = 0;
    for (let i = 0; i < limit; i++) {
      const existsAnuncios = anunciosInSearch.includes(anuncios[i]._id)
      console.log({ existsAnuncios, id: anuncios[i]._id });
      if (!existsAnuncios) {
        anunciosIds.push(anuncios[i]._id);
        searchInsert++;
        if (searchInsert == 2) {
          break;
        }
      }
    }

    if (anunciosIds.length > 0) {
      const searches = new Searches({
        query: params,
        user: userId,
        anuncios: anunciosIds,
      });
      await searches.save();
    }
  }
}

/*
 * Obtiene el PPA de los usuarios
 */
const getPPA = async (user, anuncioId) => {
  //PPA=[ ( Valoración*20) +( Número de solicitudes enviadas * .66 ) ] * [ estatus del profesor ( Profesor * 1.0, Profesor Verificado * 1.5, Profesor recomendado * 2.0, SuperProfesor *2.5 ) ]
  const { statusPoint } = await userController.getStatusAsesor(user._id);
  const totalCitas = await Cita.find({ anuncioId: anuncioId }).countDocuments()
  const reviews = await Anuncio.aggregate([
    {
      $match: {
        _id: anuncioId
      },
    },
    { $unwind: "$reviews" },
    { $group: { _id: null, avgRate: { $avg: "$reviews.rate" } } },
  ]);

  const avg = reviews[0]?.avgRate ?? 0;
  return avg * 20 + totalCitas * 3 + statusPoint;
};

/*
 * Obtiene el incremento de clicks
 * de un anuncio
 */
exports.getClicksCount = async (noIds = []) => {
  try {
    const lastWeekStart = moment().startOf('week').subtract(1, 'week');
    const lastWeekEnd = moment().endOf('week').subtract(1, 'week');
    const currentWeekStart = moment().startOf('week');
    const currentWeekEnd = moment().endOf('week');

    const anuncios = await Anuncio.find({ _id: { $nin: noIds } })
    let anunciosIds = [];

    for (let i = 0; i < anuncios.length - 1; i++) {
      const clickLastWeek = await this.count_clicks_of_week(
        anuncios[i]._id,
        new Date(lastWeekStart),
        new Date(lastWeekEnd)
      );
      const clicksCurrentWeek = await this.count_clicks_of_week(
        anuncios[i]._id,
        new Date(currentWeekStart),
        new Date(currentWeekEnd)
      );
      if ((clicksCurrentWeek.click_count * 3) >= clickLastWeek.click_count) {

        const reviews = await Anuncio.aggregate([
          {
            $match: {
              _id: mongoose.Types.ObjectId(anuncios[i]._id)
            },
          },
          { $unwind: "$reviews" },
          { $group: { _id: null, avgRate: { $avg: "$reviews.rate" } } },
        ]);
        const avg = reviews[0]?.avgRate ?? 0;

        if (avg > 4 && anuncios[i].reviews.length > 8) {
          anunciosIds.push(clicksCurrentWeek._id);
        }
      }
    }

    return anunciosIds;
  } catch (error) {
    console.log(error);
    next(error);
  }
};

/*
 * Obtiene el incremento de citas
 * de un anuncio
 */
exports.getCitasByWeek = async (noIds = []) => {
  try {
    const lastWeekStart = moment().startOf('week').subtract(1, 'week');
    const lastWeekEnd = moment().endOf('week').subtract(1, 'week');
    const currentWeekStart = moment().startOf('week');
    const currentWeekEnd = moment().endOf('week');

    const anuncios = await Anuncio.find({ _id: { $nin: noIds } })
    let anunciosIds = [];

    for (let i = 0; i < anuncios.length - 1; i++) {
      const citasLastWeek = await Anuncio.find({
        _id: anuncios[i]._id, createdAt: {
          $gte:
            new Date(lastWeekStart),
          $lte: new Date(lastWeekEnd)
        }
      }).countDocuments()
      const citasCurrentWeek = await Anuncio.find({
        _id: anuncios[i]._id, createdAt: {
          $gte:
            new Date(currentWeekStart),
          $lte: new Date(currentWeekEnd)
        }
      }).countDocuments()

      if ((citasCurrentWeek.click_count * 3) >= citasLastWeek.click_count) {
        const reviews = await Anuncio.aggregate([
          {
            $match: {
              _id: mongoose.Types.ObjectId(anuncios[i]._id)
            },
          },
          { $unwind: "$reviews" },
          { $group: { _id: null, avgRate: { $avg: "$reviews.rate" } } },
        ]);
        const avg = reviews[0]?.avgRate ?? 0;

        if (avg > 4 && anuncios[i].reviews.length > 8) {
          anunciosIds.push(citasCurrentWeek._id);
        }
      }
    }

    return anunciosIds;
  } catch (error) {
    console.log(error);
    next(error);
  }
};

/**
 * Obtiene el conteo de clicks de un anuncio
 * basado en comparación de las semanas
 */
exports.count_clicks_of_week = async (anuncioId, startDate, endDate) => {
  try {
    return await Anuncio.aggregate([
      {
        $match: {
          _id: anuncioId,
          clicks: {
            $elemMatch: {
              $gte: startDate,
              $lte: endDate
            }
          }
        }
      },
      {
        $project: {
          clicks: {
            $filter: {
              input: "$clicks",
              as: "click",
              cond: {
                $and: [
                  { $gte: ["$$click", startDate] },
                  { $lte: ["$$click", endDate] }
                ]
              }
            }
          }
        }
      },
      {
        $project: {
          click_count: { $size: "$clicks" }
        }
      }
    ])
  } catch (error) {
    console.log(error)
  }
};

/*
 * Obtiene los profesores con el status
 * Profesor recomendado o super asesor
 */
exports.getProfesoresStatusSuperAsesor = async (excludeIds) => {
  const users = await Anuncio.aggregate([
    {
      $match: {
        userId: { $nin: excludeIds }
      }
    },
    {
      $unwind: "$reviews"
    },
    {
      $group: {
        _id: "$userId",
        totalReviews: { $sum: 1 }
      }
    },
    {
      $lookup: {
        from: "citas",
        let: { userId: "$_id" },
        pipeline: [
          {
            $match: {
              $expr: { $eq: ["$to.userId", "$$userId"] }
            }
          },
          {
            $count: "citas"
          }
        ],
        as: "citas"
      }
    },
    {
      $project: {
        _id: 1,
        totalReviews: 1,
        totalCitas: { $arrayElemAt: ["$citas.citas", 0] },
      }
    },
    {
      $match: {
        totalReviews: { $gte: 6 },
        totalCitas: { $gte: 10 }
      }
    }
  ]);
  const usersIds = users.map(el => el._id)
  const anunciosResult = await Anuncio.find({ userId: { $in: usersIds } })
  //const anunciosResult = await Anuncio.aggregate([
  //  {
  //    $match: {
  //      userId: { $in: usersIds },
  //      $expr: {
  //        $and: [
  //          { $gte: [{ $size: "$reviews" }, 5] }
  //        ]
  //      }
  //    }
  //  },
  //  {
  //    $project: {
  //      _id: 1,
  //      rate_avg: { $avg: "$reviews.rate" }
  //    }
  //  },
  //  {
  //    $match: {
  //      rate_avg: { $gt: 4 }
  //    }
  //  }
  //])
  const anunciosIds = anunciosResult.map(el => el._id)

  return anunciosIds;
}

/**
 * Evalua si el anuncio esta en racha
 */
exports.is_en_racha = async (anuncioObj) => {
  const existsInRacha = await AnuncioEnRacha.findOne({ anuncio: anuncioObj._id })

  if (existsInRacha) {
    return;
  }

  const totalClicks = anuncioObj.clicks.length + 1;
  const totalCitas = await Cita
    .find({ anuncioId: anuncioObj._id, status: 2 })
    .countDocuments()

  if (totalClicks == 300 || totalClicks == 600
    || totalClicks == 900 || totalCitas == 20
    || totalCitas == 40 || totalCitas == 60) {
    const reviews = await Anuncio.aggregate([
      {
        $match: {
          _id: anuncioObj._id
        },
      },
      { $unwind: "$reviews" },
      { $group: { _id: null, avgRate: { $avg: "$reviews.rate" } } },
    ]);

    const avg = reviews[0]?.avgRate ?? 0;
    const totalReviews = anuncioObj.reviews.length;

    if (avg > 4 && totalReviews >= 5) {
      const today = moment();
      await AnuncioEnRacha.create(
        {
          anuncio: anuncioObj._id,
          user: anuncioObj.userId,
          start_at: today.toDate(),
          end_at: today.add(7, 'd').toDate()
        }
      )
    }
  }
}


/*
 * |--------------------------------------------------------------------------
 * | Funciones usadas para las rutas
 * |--------------------------------------------------------------------------
 */
exports.create = async (req, res, next) => {
  try {
    const anuncio = new Anuncio(req.body);
    await anuncio.save();

    res.status(httpStatus.CREATED);
    res.json([]);
  } catch (error) {
    next(error);
  }
};

exports.add_comment = async (req, res, next) => {
  try {
    const anuncioId = req.params.anuncioId;
    const anuncioObj = await Anuncio.findById(anuncioId);
    const userObj = await User.findById(anuncioObj.userId);
    const profile = await Profile.findOne({ userId: userObj._id });
    const { user, body, rate } = req.body;

    await Anuncio.updateOne(
      { _id: anuncioId },
      {
        $push: {
          reviews: {
            body,
            user,
            rate,
          },
        },
      },
      { upsert: true }
    );

    res.status(httpStatus.OK);
    res.json({
      anuncio: anuncioObj.transform(),
      user: userObj.transform(),
      profile: profile.transform(),
    });
  } catch (error) {
    console.log(error);
    next(error);
  }
};

/*
 * Obtiene el listado de anuncios
 */
exports.list = async (req, res, next) => {
  try {
    const params = req.query;
    const query = {};

    const andConditions = this.buildQuery(params);
    Object.assign(query, { $and: andConditions });

    const anuncios = await Anuncio.find(query.$and.length > 0 ? query : {})
      .populate({
        path: "userId",
      });

    await this.saveSearchForProfesoresRecomendadosModule(anuncios, params, req.user.id);
    const anuncios_order = await order_anuncios_by_ppa(anuncios);

    res.status(httpStatus.OK);
    res.json({ anuncios: anuncios_order });
  } catch (error) {
    console.log(error);
    next(error);
  }
};

order_anuncios_by_ppa = async (anuncios) => {
  let anunciosArr = [];
  for (let i = 0; i < anuncios.length; i++) {
    const el = anuncios[i];
    const ppa = await getPPA(el.userId, el._id);
    const userIsBlocked = await this.user_is_blocked_for_en_racha(el.userId);
    let is_enracha = false;

    if (!userIsBlocked) {
      const { statusPoint } = await userController.getStatusAsesor(el.userId._id);
      is_enracha = await this.anuncio_is_en_racha(el._id) || statusPoint >= 2;
    }

    anunciosArr.push({
      ppa: is_enracha ? ppa * 100 : ppa,
      en_racha: is_enracha ? true : false,
      ...el._doc,
    });
  }

  return anunciosArr.sort((a, b) => b.ppa - a.ppa);
}

exports.user_is_blocked_for_en_racha = async (userId) => {
  const userIsBlocked = await Report.find({ userReportId: userId })
    .countDocuments()

  return userIsBlocked >= 4
}

exports.anuncio_is_en_racha = async (anuncioId) => {
  //const totalCitas = await Cita.find({ anuncioId: anuncioId })
  //  .countDocuments();

  //if (totalCitas >= 20 && totalCitas <= 60) {
  //  return true;
  //}

  //const anunciosRate = await Anuncio.aggregate([
  //  {
  //    $match: {
  //      _id: anuncioId,
  //      $expr: {
  //        $and: [
  //          { $gte: [{ $size: "$clicks" }, 300] },
  //          { $lte: [{ $size: "$clicks" }, 900] },
  //          { $gte: [{ $size: "$reviews" }, 5] }
  //        ]
  //      }
  //    }
  //  },
  //  {
  //    $project: {
  //      _id: 1,
  //      clicks: 1,
  //      rate_avg: { $avg: "$reviews.rate" }
  //    }
  //  },
  //  {
  //    $match: {
  //      rate_avg: { $gt: 4 }
  //    }
  //  }
  //])
  //
  let anuncio = await Anuncio.findOne({ _id: anuncioId }).select('userId');
  let existsInRacha = await AnuncioEnRacha.findOne({
    $or: [
      { user: anuncio.userId },
      { anuncio: anuncioId }
    ]
  })

  if (existsInRacha) {
    return true
  }

  return false;
}

/**
 * Obtiene los anuncios en racha para el home
 */
exports.en_racha_home = async (req, res, next) => {
  try {
    const usersWith4Reports = await Report.aggregate([
      { $group: { _id: "$userReportId", count: { $sum: 1 } } },
      { $match: { count: { $gte: 4 } } },
      { $project: { _id: 1 } }
    ])
    const idsBlockedUsers = usersWith4Reports.map(el => el._id);
    const anunciosEnRacha = await AnuncioEnRacha.find({
      $and: [
        { user: { $nin: idsBlockedUsers } },
        { in_home: true },
      ]
    })
    const idsAnunciosInRacha = anunciosEnRacha.map(el => el.anuncio)
    const en_racha = await Anuncio.find({ _id: { $in: idsAnunciosInRacha } })
      .populate('userId')

    res.status(httpStatus.OK);
    res.json({ en_racha });
  } catch (error) {
    console.log(error);
    next(error);
  }
};

exports.en_racha = async (req, res, next) => {
  try {
    const usersWith4Reports = await Report.aggregate([
      { $group: { _id: "$userReportId", count: { $sum: 1 } } },
      { $match: { count: { $gte: 4 } } },
      { $project: { _id: 1 } }
    ])
    const idsBlockedUsers = usersWith4Reports.map(el => el._id);
    const idsAnunciosProfesoresStatusRecomendados = await this.getProfesoresStatusSuperAsesor(idsBlockedUsers);

    const anunciosEnRacha = await AnuncioEnRacha.find({ anuncio: { $nin: idsAnunciosProfesoresStatusRecomendados } });

    const idsAnuncios = idsAnunciosProfesoresStatusRecomendados
      .concat(anunciosEnRacha.map(el => el.anuncio));

    const en_racha = await Anuncio.find({ _id: { $in: idsAnuncios } }).select('userId');
    const anuncios = await Anuncio.find({ userId: { $in: en_racha.map(el => el.userId) } })
      .populate('userId')

    const anuncios_order = await order_anuncios_by_ppa(anuncios);

    res.status(httpStatus.OK);
    res.json({ en_racha: anuncios_order });
  } catch (error) {
    console.log(error);
    next(error);
  }
};

/*
 * Esto lo calcula al instante
 */
exports.en_racha_realtime = async (excludeIds) => {
  try {
    const anunciosByClick = await Anuncio.aggregate([
      {
        $match: {
          _id: { $nin: excludeIds },
          $expr: {
            $and: [
              { $gte: [{ $size: "$clicks" }, 300] },
              { $lte: [{ $size: "$clicks" }, 900] },
              { $gte: [{ $size: "$reviews" }, 5] }
            ]
          }
        }
      },
      {
        $project: {
          _id: 1,
          clicks: 1,
          rate_avg: { $avg: "$reviews.rate" }
        }
      },
      {
        $match: {
          rate_avg: { $gt: 4 }
        }
      }
    ])

    const excludesAllIds = excludeIds.concat(anunciosByClick.map(el => el._id))

    let anunciosByCitasI = await Anuncio.aggregate([
      {
        $lookup: {
          from: "citas",
          localField: "_id",
          foreignField: "anuncioId",
          as: "citas"
        }
      },
      {
        $match: {
          $and: [
            { _id: { $nin: excludesAllIds } },
            { "citas": { $exists: true, $not: { $size: 0 } } },
            { $expr: { $gte: [{ $size: "$citas" }, 1] } },
            { $expr: { $lte: [{ $size: "$citas" }, 90] } }
          ]
        }
      }
    ])
    const anunciosByCitas = await Anuncio.aggregate([
      {
        $match: {
          _id: { $in: anunciosByCitasI.map(el => mongoose.Types.ObjectId(el._id)) },
          $expr: {
            $and: [
              { $gte: [{ $size: "$reviews" }, 5] },
            ]
          },
        }
      },
      {
        $project: {
          _id: 1,
          clicks: 1,
          rate_avg: { $avg: "$reviews.rate" }
        }
      },
      {
        $match: {
          rate_avg: { $gt: 4 }
        }
      }
    ])

    return excludesAllIds.concat(
      anunciosByCitas.map(el => mongoose.Types.ObjectId(el._id)),
    );
  } catch (error) {
    console.log(error);
  }
};

exports.get = async (req, res, next) => {
  try {
    const auth = req.user;
    const now = new Date();

    const anuncioId = req.params.anuncioId;
    const anuncioObj = await Anuncio.findOne({
      _id: anuncioId,
    });
    const citas = await Cita.find({
      anuncioId: anuncioId,
    });

    const user = await User.findById(anuncioObj.userId);
    const profile = await Profile.findOne({ userId: user._id });

    const hasCitaPending = await Cita.find({
      "from.userId": req.user._id,
      anuncioId: anuncioId,
      status: "1",
    });
    const myCita = await Cita.findOne({
      "from.userId": auth.id,
      anuncioId: anuncioId,
      status: "2",
    });

    await Anuncio.updateOne(
      {
        _id: anuncioId,
      },
      { $push: { clicks: now } }
    );

    const userIsBlocked = await this.user_is_blocked_for_en_racha(anuncioObj.userId._id);
    let is_enracha = false;

    if (!userIsBlocked) {
      const { statusPoint } = await userController.getStatusAsesor(anuncioObj.userId._id);
      is_enracha = await this.anuncio_is_en_racha(anuncioObj._id) || statusPoint >= 2;
    }

    await this.is_en_racha(anuncioObj);

    res.status(httpStatus.OK);
    res.json({
      anuncio: {
        en_racha: is_enracha ? true : false,
        ...anuncioObj.transform(),
      },
      user: user.transform(),
      profile: profile.transform(),
      hasCitaPending,
      citas,
      myCita,
    });
  } catch (error) {
    console.log(error);
    next(error);
  }
};

exports.impacto = async (req, res, next) => {
  try {
    const now = new Date();
    const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()));
    const endOfWeek = new Date(now.setDate(now.getDate() - now.getDay() + 6));
    const anuncioId = req.params.anuncioId;
    const anuncioObj = await Anuncio.findOne({
      _id: anuncioId,
    });
    const citas = await Cita.find({
      anuncioId: anuncioId,
    });

    res.status(httpStatus.OK);
    res.json({
      anuncio: anuncioObj.transform(),
      citas,
      dates: { startOfWeek, endOfWeek },
    });
  } catch (error) {
    console.log(error);
    next(error);
  }
};

exports.update = async (req, res, next) => {
  try {
    const anuncioId = req.params.anuncioId;
    await Anuncio.updateOne({ _id: anuncioId }, req.body);

    res.status(httpStatus.OK);
    res.json({});
  } catch (error) {
    console.log(error);
    next(error);
  }
};

exports.delete = async (req, res, next) => {
  try {
    const anuncioId = req.params.anuncioId;
    await Anuncio.deleteOne({ _id: anuncioId });

    res.status(httpStatus.OK);
    res.json({});
  } catch (error) {
    console.log(error);
    next(error);
  }
};

/**
 * Obtiene los anuncios recomendados
 */
exports.anuncios_recomendados = async (req, res, next) => {
  try {
    const anuncios = await Searches.find({
      user: req.user.id,
    })
      .populate({
        path: "anuncios",
        populate: {
          path: "userId",
        },
      })
      .limit(3)
      .sort({ _id: -1 });

    let anunciosObj = [];
    for (let i = 0; i < anuncios.length; i++) {
      const data = anuncios[i].anuncios.slice(0, 2)
      if (anunciosObj.length > 0) {
        anunciosObj = anunciosObj.concat(data)
      } else {
        anunciosObj = data
      }
    }

    const anuncios_order = await order_anuncios_by_ppa(anunciosObj);

    res.status(httpStatus.OK);
    res.json({ anuncios_recomendados: anuncios_order });
  } catch (error) {
    console.log(error);
    next(error);
  }
}

/*
 * Sube las imagenes a aws
 */
exports.uploadFile = (req, res, next) => {
  const AWS = require("aws-sdk");
  const file = req.file;

  AWS.config.update({
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  });

  const s3 = new AWS.S3();
  console.log(file.buffer);

  const params = {
    Bucket: process.env.AWS_BUCKET,
    Key: `edu-punto/anuncios/${file.originalname}`,
    Body: file.buffer,
  };

  s3.upload(params, async (err, data) => {
    if (err) {
      console.error(err);
      res.status(500).send(err.message);
    } else {
      res.send(data);
    }
  });
};

/*
 * Graficas de impacto
 */
exports.grap_impacto = async (req, res, next) => {
  try {
    const { range } = req.body

    const startOfRangeDate = moment(range.startDate).toDate() ?? moment().startOf('week').toDate();
    const endOfRangeDate = moment(range.endDate).toDate() ?? moment().endOf('week').toDate();
    const dateRange = getDateRange(startOfRangeDate, endOfRangeDate);

    let labels = [];
    let values = [];

    const result = await Anuncio.aggregate([
      { $unwind: "$clicks" },
      {
        $match: {
          "clicks": {
            $gte: startOfRangeDate,
            $lte: endOfRangeDate
          }
        }
      },
      {
        $group: {
          _id: {
            $dateToString: {
              format: "%Y-%m-%d",
              date: "$clicks"
            }
          },
          totalClicks: { $sum: 1 }
        }
      },
      {
        $project: {
          _id: 0,
          date: "$_id",
          totalClicks: 1
        }
      }
    ]);

    for (const day of dateRange) {
      const x = moment(day).format('YYYY-MM-DD');
      const y = result.find(el => el.date == x)
      labels.push(x);

      if (y) {
        values.push(y.totalClicks)
      } else {
        values.push(0)
      }
    }

    res.status(httpStatus.OK);
    res.json({ labels, values });
  } catch (error) {
    console.log(error);
    next(error);
  }
};
