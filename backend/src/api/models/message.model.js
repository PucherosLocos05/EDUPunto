const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
  sender: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  recipient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  text: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

messageSchema.method({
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
  const messageObj = new Message(req.body);
  messageObj.save();
  return messageObj;
};

/**
 * @typedef Message
 */
const Message = mongoose.model("Message", messageSchema);
module.exports = Message;
