const mongoose = require("mongoose");

/**
 * Anuncio Schema
 * @private
 */
const anuncioSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    picture: {
      type: "String",
      default:
        "https://upload.wikimedia.org/wikipedia/commons/1/14/No_Image_Available.jpg",
      required: false,
    },
    title: {
      type: "String",
      required: true,
    },
    about: {
      type: "String",
      required: true,
    },
    tiempo_respuesta: {
      type: "String",
      required: true,
    },
    nivel: {
      type: "String",
      required: true,
    },
    precio: {
      type: "Number",
      required: true,
    },
    state: {
      type: "String",
    },
    municipaly: {
      type: "String",
    },
    materia: {
      type: "String",
      required: true,
    },
    type_class: {
      type: "String",
      required: false,
    },
    reviews: {
      required: false,
      type: Array,
      default: [],
    },
    address: {
      type: String,
    },
    lat: {
      type: String,
    },
    lng: {
      type: String,
    },
    clicks: {
      required: false,
      type: Array,
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

anuncioSchema.method({
  transform() {
    const transformed = {};

    const fields = [
      "id",
      "picture",
      "title",
      "about",
      "tiempo_respuesta",
      "nivel",
      "precio",
      "state",
      "municipaly",
      "materia",
      "type_class",
      "reviews",
      "clicks",
      "createdAt",

      "lat",
      "lng",
      "address",
    ];

    fields.forEach((field) => {
      transformed[field] = this[field];
    });

    return transformed;
  },
});

exports.create = async (req, res, next) => {
  const anuncioObj = new Anuncio(req.body);
  anuncioObj.save();
  return anuncioObj;
};

/**
 * @typedef Anuncio
 */
const Anuncio = mongoose.model("Anuncio", anuncioSchema);
module.exports = Anuncio;
