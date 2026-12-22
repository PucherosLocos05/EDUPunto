const mongoose = require("mongoose");

/**
 * Cita Schema
 * @private
 */
const citaSchema = new mongoose.Schema(
  {
    to: {
      userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },
      name: {
        type: String,
        maxlength: 128,
        index: true,
        trim: true,
      },
      lastname: {
        type: String,
        maxlength: 128,
        index: true,
        trim: true,
      },
      notification: {
        title: {
          type: String
        },
        reminder: {
          type: String
        },
        date_at: {
          type: Date
        }
      }
    },
    from: {
      userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },
      name: {
        type: String,
        maxlength: 128,
        index: true,
        trim: true,
      },
      lastname: {
        type: String,
        maxlength: 128,
        index: true,
        trim: true,
      },
      role: {
        type: String,
        default: 'user',
      },
      notification: {
        title: {
          type: String
        },
        reminder: {
          type: String
        },
        date_at: {
          type: Date
        }
      }
    },
    anuncioId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Anuncio",
      required: true,
    },
    type_class: {
      type: String,
    },
    discord: {
      type: String,
    },
    skype: {
      type: String,
    },
    /* 0 = Cancelada, 1 = Pendiente, 2 = Aceptada*/
    status: {
      type: String,
      default: 1
    },
    tel: {
      type: String,
    },
    duration: {
      type: String,
      required: true,
    },
    date_at: {
      type: Date,
      required: true,
    },
    hour: {
      type: String,
      required: true,
    },
    class_is_for: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

citaSchema.method({
  transform() {
    const transformed = {};
    const fields = [
      "id",
      "to",
      "from",
      "date_at",
      "hour",
      "status",
      "class_is_for",
      "duration",
      "type_class",
      "skype",
      "discord",
      "tel",
    ];

    fields.forEach((field) => {
      transformed[field] = this[field];
    });

    return transformed;
  },
});

exports.create = async (req, res, next) => {
  const citaObj = new Cita(req.body);
  citaObj.save();
  return citaObj;
};

/**
 * @typedef Cita
 */
const Cita = mongoose.model("Cita", citaSchema);
module.exports = Cita;
