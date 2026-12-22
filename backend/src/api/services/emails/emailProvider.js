const Email = require('email-templates');
const nodemailer = require('nodemailer');
const { emailConfig } = require('../../../config/vars');

// SMTP is the main transport in Nodemailer for delivering messages.
// SMTP is also the protocol used between almost all email hosts, so its truly universal.
// if you dont want to use SMTP you can create your own transport here
// such as an email service API or nodemailer-sendgrid-transport
//
const transporter = nodemailer.createTransport({
  port: emailConfig.port,
  host: emailConfig.host,
  auth: {
    user: emailConfig.username,
    pass: emailConfig.password,
  },
  secure: false, // upgrades later with STARTTLS -- change this based on the PORT
});

// verify connection configuration
transporter.verify((error) => {
  if (error) {
    console.log(error.message)
    console.log('error with email connection');
  }
});

exports.sendCitaReminder = async (to, data) => {
  const { title, status, date_at, hour, duration, class_is_for } = data;

  const email = new Email({
    message: {
      from: emailConfig.email_sender,
      subject: 'Tu cita esta cerca'
    },
    // uncomment below to send emails in development/test env:
    send: true,
    transport: transporter,
  });

  email
    .send({
      message: {
        to: to,
        html: `
          <strong>${title}</strong> <br>
          Estatus: ${status} <br>
          Fecha: ${date_at} <br>
          Hora: ${hour} <br>
          Duración: ${duration} <br>
          Para quien es la clase: ${class_is_for} <br>
        `
      },
    })
    .catch((error) => console.log(error.message));

  return {};
};
