const mongoose = require("mongoose");

/**
 * Profile Schema
 * @private
 */
const profileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    materia: {
      type: "String",
      required: true,
    },
    bio: {
      type: "String",
      required: true,
    },
    class_about: {
      type: "String",
      required: true,
    },
    type_class: {
      type: "String",
      required: true,
    },
    state: {
      type: "String",
    },
    municipaly: {
      type: "String",
    },
    tel: {
      type: "String",
      required: true,
    },
    avatar: {
      type: "String",
      required: false,
    },
    discord: {
      type: "String",
      required: false,
    },
    skype: {
      type: "String",
      required: false,
    },
    certifications: {
      type: "Object",
      required: false,
      default: [],
    },
    location: {
      type: "Object",
      required: false,
      default: {},
    },
    schedules: {
      type: "Object",
      default: {},
      required: false,
    },
  },
  {
    timestamps: true,
  }
);

profileSchema.method({
  transform() {
    const transformed = {};
    const fields = [
      "id",
      "userId",
      "materia",
      "bio",
      "class_about",
      "type_class",
      "state",
      "municipaly",
      "tel",
      "skype",
      "discord",
      "schedules",
      "location",
      "certifications",
      "createdAt",
      "address",
      "lat",
      "lng",
    ];

    fields.forEach((field) => {
      transformed[field] = this[field];
    });

    return transformed;
  },
});

exports.create = async (req, res, next) => {
  const profileObj = new Profile(req.body);
  profileObj.save();
  return profileObj;
};

/**
 * @typedef Profile
 */
const Profile = mongoose.model("Profile", profileSchema);
module.exports = Profile;
