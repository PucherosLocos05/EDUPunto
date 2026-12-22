const mongoose = require('mongoose');
const crypto = require('crypto');
const moment = require('moment-timezone');

const loginAttempSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
});

/**
 * @typedef LoginAttemp
 */
const LoginAttemp = mongoose.model('LoginAttemp', loginAttempSchema);
module.exports = LoginAttemp;
