const mongoose = require("mongoose");

/**
 * Search Schema
 * @private
 */
const searchesSchema = new mongoose.Schema(
  {
    query: {
      type: "Object",
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    anuncios: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Anuncio",
        required: true,
      },
    ],
  },
  {
    timestamps: true,
  }
);

searchesSchema.method({
  transform() {
    const transformed = {};
    const fields = ["id", "query", "createdAt"];

    fields.forEach((field) => {
      transformed[field] = this[field];
    });

    return transformed;
  },
});

exports.create = async (req, res, next) => {
  const profileObj = new Search(req.body);
  profileObj.save();
  return profileObj;
};

/**
 * @typedef Search
 */
const Search = mongoose.model("Search", searchesSchema);
module.exports = Search;
