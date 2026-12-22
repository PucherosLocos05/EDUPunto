const httpStatus = require("http-status");
const { omit } = require("lodash");
const bcrypt = require("bcryptjs");
const uuidv4 = require("uuid/v4");
const APIError = require("../errors/api-error");
const path = require("path");
const mongoose = require("mongoose");

const User = require("../models/user.model");
const Anuncio = require("../models/anuncios.model");
const Cita = require("../models/cita.model");
const Profile = require("../models/profile.model");
const Message = require("../models/message.model");
const Chat = require("../models/chat.model");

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
 * Get user
 * @public
 */
exports.get = (req, res) => res.json(req.locals.user.transform());

/**
 * Get logged in user info
 * @public
 */
exports.loggedIn = (req, res) => res.json(req.user.transform());

/**
 * Create new user
 * @public
 */
exports.create = async (req, res, next) => {
  try {
    const user = new User(req.body);
    const savedUser = await user.save();
    res.status(httpStatus.CREATED);
    res.json(savedUser.transform());
  } catch (error) {
    next(User.checkDuplicateEmail(error));
  }
};

/**
 * Replace existing user
 * @public
 */
exports.replace = async (req, res, next) => {
  try {
    const { user } = req.locals;
    console.log(req.body);
    const newUser = new User(req.body);
    const ommitRole = user.role !== "maestro" ? "role" : "";
    const newUserObject = omit(newUser.toObject(), "_id", ommitRole);

    await user.updateOne(newUserObject, { override: true, upsert: true });
    const savedUser = await User.findById(user._id);

    res.json(savedUser.transform());
  } catch (error) {
    next(User.checkDuplicateEmail(error));
  }
};

const hashPassword = async (password) => {
  const rounds = 10;
  const hash = await bcrypt.hash(password, rounds);
  return hash;
};

const comparePassword = async (password, hash) => {
  return await bcrypt.compare(password, hash);
};

exports.update_password = async (req, res, next) => {
  try {
    const { user } = req.locals;
    const { current_password, new_password } = req.body;
    const userObj = await User.findOne({ _id: user._id });
    const isMatchPassword = await comparePassword(current_password, userObj.password);

    if (!isMatchPassword) {
      throw new APIError({
        status: 409,
        message: "La contraseña actual no es la correcta.",
      });
    }
    const newPws = await hashPassword(new_password);
    await User.updateOne({ _id: user._id }, { password: newPws });

    const savedUser = await User.findById(user._id);

    res.json(savedUser.transform());
  } catch (error) {
    return next(error);
  }
};

/**
 * Update existing user
 * @public
 */
exports.update = (req, res, next) => {
  const ommitRole = req.locals.user.role !== "maestro" ? "role" : "";
  const updatedUser = omit(req.body, ommitRole);
  const user = Object.assign(req.locals.user, updatedUser);

  user
    .save()
    .then((savedUser) => res.json(savedUser.transform()))
    .catch((e) => next(User.checkDuplicateEmail(e)));
};

/**
 * Get user list
 * @public
 */
exports.list = async (req, res, next) => {
  try {
    const users = await User.list(req.query);
    const transformedUsers = users.map((user) => user.transform());
    res.json(transformedUsers);
  } catch (error) {
    next(error);
  }
};

/**
 * Delete user
 * @public
 */
exports.remove = async (req, res, next) => {
  const { user } = req.locals;

  await Anuncio.deleteMany({ userId: user.id });
  await Message.deleteMany({
    $or: [{ recipient: user.id }, { sender: user.id }],
  });
  await Chat.deleteMany({
    participants: { $in: [user.id] },
  });
  await Cita.deleteMany({
    $or: [{ "to.userId": user.id }, { "from.userId": user.id }],
  });
  await Profile.deleteMany({ userId: user.id });

  user
    .remove()
    .then(() => res.status(httpStatus.NO_CONTENT).end())
    .catch((e) => next(e));
};

exports.uploadCertification = (req, res, next) => {
  const AWS = require("aws-sdk");
  const file = req.file;

  AWS.config.update({
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  });

  const s3 = new AWS.S3();
  const ext = path.extname(file.originalname);
  const fileName = uuidv4() + ext;

  const params = {
    Bucket: process.env.AWS_BUCKET,
    Key: `edu-punto/certifications/${fileName}`,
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

exports.uploadFile = (req, res, next) => {
  const AWS = require("aws-sdk");
  const file = req.file;

  AWS.config.update({
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  });

  const s3 = new AWS.S3();
  const ext = path.extname(file.originalname);
  const fileName = uuidv4() + ext;

  const params = {
    Bucket: process.env.AWS_BUCKET,
    Key: `edu-punto/${fileName}`,
    Body: file.buffer,
  };

  s3.upload(params, async (err, data) => {
    if (err) {
      console.error(err);
      res.status(500).send(err.message);
    } else {
      await User.updateOne({ _id: req.body.userId }, { avatar: data.Location });
      res.send(data);
    }
  });
};

/**
 * Retorna el status del asesor
 */
exports.status_asesor = async (req, res, next) => {
  const userId = req.params.userId;

  try {
    const { statusAsesor, nextStatus, totalCitas, totalReviews, statusPoint } = await this.getStatusAsesor(userId)

    res.json({ statusAsesor, nextStatus, totalCitas, totalReviews, statusPoint });
  } catch (error) {
    next(error);
  }
};

/**
 * Calcula el estatus del asesor
 */
exports.getStatusAsesor = async (userId) => {
  try {

    const reviewsAndCitasCount = await Anuncio.aggregate([
      {
        $match: { userId: mongoose.Types.ObjectId(userId) }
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
          totalCitas: { $arrayElemAt: ["$citas.citas", 0] }
        }
      }
    ])

    let statusAsesor = 'Asesor'; // Asesor
    let nextStatus = 'Asesor verificado'; // Asesor
    let statusPoint = 1;

    const totalCitas = reviewsAndCitasCount.length > 0 ? reviewsAndCitasCount[0].totalCitas : 0;
    const totalReviews = reviewsAndCitasCount.length > 0 ? reviewsAndCitasCount[0].totalReviews : 0;

    if (totalCitas >= 5 && totalReviews >= 3) {
      statusAsesor = 'Asesor verificado';
      nextStatus = 'Asesor recomendado';
      statusPoint = 1.5
    }
    if (totalReviews >= 6 && totalCitas >= 10) {
      statusAsesor = 'Asesor recomendado';
      nextStatus = 'Super asesor';
      statusPoint = 2
    }
    if (totalReviews >= 10 && totalCitas >= 25) {
      statusAsesor = 'Super asesor';
      nextStatus = '';
      statusPoint = 3
    }

    return { statusAsesor, nextStatus, totalCitas, totalReviews, statusPoint };
  } catch (err) {
    console.log(err)
  }
}
