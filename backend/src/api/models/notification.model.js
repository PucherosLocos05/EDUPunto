const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema({
  anuncios: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Anuncio",
    required: true,
  }],
  teachers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  }],
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  message: {
    type: String
  }
});

notificationSchema.method({
  transform() {
    const transformed = {};
    const fields = ["id"];

    fields.forEach((field) => {
      transformed[field] = this[field];
    });

    return transformed;
  },
});

exports.create = async (req, res, next) => {
  const notificationObj = new Notification(req.body);
  notificationObj.save();
  return notificationObj;
};

/**
 * @typedef Notification
 */
const Notification = mongoose.model("Notification", notificationSchema);
module.exports = Notification;
