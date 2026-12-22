const express = require('express');
const userRoutes = require('./user.route');
const authRoutes = require('./auth.route');
const profileRoutes = require('./profile.route');
const anuncioRoutes = require('./anuncios.route');
const reportRoutes = require('./report.route');
const citasRoute = require('./cita.route');
const chatRoute = require('./chat.route');
const notificationRoute = require('./notifications.route');

const router = express.Router();

router.use('/users', userRoutes);
router.use('/auth', authRoutes);
router.use('/profiles', profileRoutes);
router.use('/reports', reportRoutes);
router.use('/anuncios', anuncioRoutes);
router.use('/citas', citasRoute);
router.use('/chats', chatRoute);
router.use('/notifications', notificationRoute);

module.exports = router;
