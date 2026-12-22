// make bluebird default Promise
Promise = require('bluebird'); // eslint-disable-line no-global-assign
const { port, env } = require('./config/vars');
const logger = require('./config/logger');
const app = require('./config/express');
const mongoose = require('./config/mongoose');
const moment = require('moment-timezone');
moment.tz.setDefault('America/Mexico_City');

const emailService = require('./api/services/emails/emailProvider.js')

/** Notifications */
const Cita = require("./api/models/cita.model");
const cron = require('node-cron');
const { parseInt } = require('lodash');

cron.schedule('* * * * *', async () => {
  const startOfDay = moment().startOf('day').tz('America/Mexico_City').format('YYYY-MM-DD')
  const endOfDay = moment().endOf('day').tz('America/Mexico_City').toDate();

  const citas = await Cita.find({
    'date_at':
    {
      $gte: startOfDay,
      $lte: endOfDay
    },
    status: 2
  })
    .populate({
      path: 'to.userId',
      model: 'User'
    })
    .populate({
      path: 'from.userId',
      model: 'User'
    });

  citas.forEach(async el => {
    const day = `${moment(el.date).format("YYYY-MM-DD")}T${el.hour}`
    const current = moment()
    const diffInMinutes = moment(day).diff(current, 'minutes');

    let teacherReminder = el.to?.notification?.reminder;
    let studentReminder = el.from?.notification?.reminder;

    teacherReminder = teacherReminder ? parseInt(teacherReminder) : 5;
    studentReminder = studentReminder ? parseInt(studentReminder) : 5;

    const teacherEmail = el.to.userId.email;
    const studentEmail = el.from.userId.email;
    const studentTitle = el.from?.notification?.title;
    const teacherTitle = el.to?.notification?.title;
    const class_is_for = el.class_is_for == 'Para mi' ? el.from.name : el.class_is_for

    if (teacherReminder && diffInMinutes == teacherReminder) {
      try {
        emailService.sendCitaReminder(teacherEmail, {
          title: teacherTitle,
          status: 'Maestro',
          date_at: moment(el.date_at).format('YYYY-MM-DD') ?? '',
          hour: el.hour,
          duration: el.duration,
          class_is_for: class_is_for
        });
      } catch (err) {
        console.log(err);
      }
    }

    if (studentReminder && diffInMinutes == studentReminder) {
      try {
        emailService.sendCitaReminder(studentEmail, {
          title: studentTitle,
          status: 'Alumno',
          date_at: moment(el.date_at).format('YYYY-MM-DD') ?? '',
          hour: el.hour,
          duration: el.duration,
          class_is_for: class_is_for
        });
      } catch (err) {
        console.log(err);
      }
    }

  })
});

// open mongoose connection
mongoose.connect();

// listen to requests
app.listen(port, () => logger.info(`server started on port ${port} (${env})`));

/**
* Exports express
* @public
*/
module.exports = app;
