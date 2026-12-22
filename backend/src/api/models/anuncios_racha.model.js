const mongoose = require("mongoose");

/**
 * AnuncioEnRacha Schema
 * @private
 */
const anuncioEnRachaSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    anuncio: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Anuncio",
      required: true,
    },
    in_home: {
      type: Boolean,
      default: false
    },
    start_at: {
      type: Date
    },
    end_at: {
      type: Date
    }
  },
  {
    timestamps: true,
  }
);

anuncioEnRachaSchema.method({
  transform() {
    const transformed = {};

    const fields = [
      "id",
      "anuncio",
      "user",
      "start_at",
      "end_at",
    ];

    fields.forEach((field) => {
      transformed[field] = this[field];
    });

    return transformed;
  },
});

exports.create = async (req, res, next) => {
  const anuncioEnRachaObj = new AnuncioEnRacha(req.body);
  anuncioEnRachaObj.save();
  return anuncioEnRachaObj;
};

/**
 * @typedef AnuncioEnRacha
 */
const AnuncioEnRacha = mongoose.model("anuncios_en_racha", anuncioEnRachaSchema);
module.exports = AnuncioEnRacha;
