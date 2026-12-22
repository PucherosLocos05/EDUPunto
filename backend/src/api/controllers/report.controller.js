const httpStatus = require("http-status");
const User = require("../models/user.model");
const Report = require("../models/report.model");
const mongoose = require("mongoose");

// Para eliminar todo del usuario
const Anuncio = require("../models/anuncios.model");
const Cita = require("../models/cita.model");
const Profile = require("../models/profile.model");
const Message = require("../models/message.model");

const moment = require('moment');

exports.load = async (req, res, next, id) => {
  try {
    const report = await Report.findById(id);
    req.locals = { report };
    return next();
  } catch (error) {
    return next(error);
  }
};

exports.create = async (req, res, next) => {
  try {

    const report = new Report(req.body);
    await report.save();

    const reports = await Report.aggregate(
      [
        {
          $match: {
            userReportId: mongoose.Types.ObjectId(req.body.userReportId),
          },
        },
        {
          $group: {
            _id: "$reasons",
            count: { $sum: 1 },
          },
        },
      ],
      async function(err, result) {
        if (err) {
          console.log(err);
          return;
        }
        //Que el usuario tenga 4 reportes de cada tipo. ( Son 4 opciones)
        already_four_reports = 0;
        //Que el usuario tenga 10 reportes en alguno de los tipos de reporte.
        already_ten_reports = 0;
        //Que el usuario tenga 20 reporte en general.
        total_reports = 0;

        result.forEach(async (el) => {
          if (el.count >= 4) { // 4
            already_four_reports++;
          }
          total_reports = total_reports + el.count;
        });

        if (
          result.length == 4 ||
          already_four_reports == 1 ||
          total_reports >= 8 // 20
        ) {
          const user = { id: req.body.userReportId };
          await Anuncio.deleteMany({ userId: user.id });
          await Message.deleteMany({ userId: user.id });
          await Cita.deleteMany({
            $or: [{ "to.userId": user.id }, { "from.userId": user.id }],
          });
          await Profile.deleteMany({ userId: user.id });

          await User.findById(user.id).remove();
        }
      }
    );

    res.status(httpStatus.CREATED);
    res.json([]);
  } catch (error) {
    next(error);
  }
};

exports.can_report = async (req, res, next) => {
  try {
    const { userId } = req.body
    const dateThreeDaysAgo = moment().subtract(3, 'days').toDate();
    const query = { userId: req.user.id, userReportId: userId, createdAt: { $gte: dateThreeDaysAgo } };
    const reports = await Report.find(query)

    res.status(httpStatus.CREATED);
    res.json(reports.length < 1);
  } catch (error) {
    next(error);
  }
};
