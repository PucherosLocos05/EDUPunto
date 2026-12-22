const httpStatus = require("http-status");
const mongoose = require("mongoose");
const User = require("../models/user.model");
const Profile = require("../models/profile.model");
const Anuncio = require("../models/anuncios.model");
const Cita = require("../models/cita.model");
const Report = require("../models/report.model");

/**
 * Load user and append to req.
 * @public
 */
exports.load = async (req, res, next, id) => {
  try {
    const user = await User.get(id);
    req.locals = { user };
    return next();
  } catch (error) {
    return next(error);
  }
};

/**
 * Get profile
 * @public
 */
exports.get = (req, res) => res.json(req.locals.user.transform());

/**
 * Get logged in user info
 * @public
 */
exports.loggedIn = (req, res) => res.json(req.user.transform());

/**
 * Create new profile
 * @public
 */
exports.create = async (req, res, next) => {
  try {
    const userObj = await User.findById(req.body.userId);

    const profile = new Profile(req.body);
    await profile.save();

    await userObj.updateOne(
      { role: "maestro" },
      { override: true, upsert: true }
    );

    res.status(httpStatus.CREATED);
    res.json([]);
  } catch (error) {
    next(error);
  }
};

/**
 * Create new profile
 * @public
 */
exports.get = async (req, res, next) => {
  try {
    const user = req.user.transform();
    const profileId = req.params.profileId;
    const profileObj = await Profile.findOne({ userId: profileId });
    const userObj = await User.findById(profileId);
    const reports = await Report.findOne({
      userId: user.id,
      userReportId: profileId,
    });

    res.status(httpStatus.OK);
    res.json({
      profile: profileObj ? profileObj.transform() : null,
      user: userObj.transform(),
      reports,
    });
  } catch (error) {
    console.log(error);
    next(error);
  }
};

exports.stats = async (req, res, next) => {
  try {
    const profileId = req.params.profileId;

    const totalAnuncios = await Anuncio.countDocuments({
      userId: mongoose.Types.ObjectId(profileId),
    });
    const totalCitas = await Cita.countDocuments({
      "to.userId": mongoose.Types.ObjectId(profileId),
      status: "2",
    });
    console.log(req.user.id)
    const totalReviews = await Anuncio.aggregate([
      { $match: { "userId": mongoose.Types.ObjectId(req.user.id) } },
      {
        $project: {
          _id: 1,
          name: 1,
          reviewCount: { $size: "$reviews" },
        },
      },
    ]);
    let total = 0;
    totalReviews.forEach((el) => {
      total += el.reviewCount;
    });

    res.status(httpStatus.OK);
    res.json({ total, totalAnuncios, totalCitas });
  } catch (error) {
    console.log(error);
    next(error);
  }
};

exports.update = async (req, res, next) => {
  try {
    const profileId = req.params.profileId;
    await Profile.updateOne({ userId: profileId }, req.body);

    res.status(httpStatus.OK);
    res.json({});
  } catch (error) {
    console.log(error.message);
    next(error);
  }
};
