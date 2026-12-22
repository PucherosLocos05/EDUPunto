const mongoose = require("mongoose");


const chatSchema = new mongoose.Schema({
  anuncioId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Anuncio',
    required: true
  },
  wait: {
    type: mongoose.Schema.Types.ObjectId
  },
  close_chat: {
    type: Boolean,
    default: false
  },
  cita: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Cita',
  },
  participants: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }],
  messages: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Message',
    required: true
  }]
});

chatSchema.method({
  transform() {
    const transformed = {};
    const fields = [
      "id",
    ];

    fields.forEach((field) => {
      transformed[field] = this[field];
    });

    return transformed;
  },
});

exports.create = async (req, res, next) => {
  const chatObj = new Chat(req.body);
  chatObj.save();
  return chatObj;
};

/**
 * @typedef Chat
 */
const Chat = mongoose.model("Chat", chatSchema);
module.exports = Chat;
