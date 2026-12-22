const mongoose = require("mongoose");

/**
 * Report Schema
 * @private
 */
const reportSchema = new mongoose.Schema(
  {
    userReportId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    reasons: {
      type: "String",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

reportSchema.method({
  transform() {
    const transformed = {};
    const fields = ["id", "userReportId", "userId", "reasons", "createdAt"];

    fields.forEach((field) => {
      transformed[field] = this[field];
    });

    return transformed;
  },
});

exports.create = async (req, res, next) => {
  const profileObj = new Report(req.body);
  profileObj.save();
  return profileObj;
};

/**
 * @typedef Report
 */
const Report = mongoose.model("Report", reportSchema);
module.exports = Report;
