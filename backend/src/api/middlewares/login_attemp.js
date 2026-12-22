const LoginAttempt = require('../models/login_attemp.model.js');

const MAX_LOGIN_ATTEMPTS = 3;

module.exports = async (req, res, next) => {
  const { email } = req.body;
  const username = email;

  try {
    const loginAttempts = await LoginAttempt.find({ username })
      .sort({ timestamp: -1 })
      .limit(MAX_LOGIN_ATTEMPTS);

    const lastLoginAttempt = loginAttempts[loginAttempts.length - 1];

    if (lastLoginAttempt && Date.now() - lastLoginAttempt.timestamp < 60000) {
      // The user has made too many login attempts in the last minute
      return res.status(429).json({ message: 'Llegaste al limite de intentos de incio de sesión, por favor intentalo de nuevo en 1 minuto.' });
    }
  } catch (err) {
    return res.status(500).json({ message: 'Server error' });
  }

  next();
};
