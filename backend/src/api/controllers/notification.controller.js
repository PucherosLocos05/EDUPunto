const Notification = require("../models/notification.model");
const Anuncio = require("../models/anuncios.model");
const Chat = require("../models/chat.model");
const Message = require("../models/message.model");
const Pusher = require("pusher");

const pusher = new Pusher({
  appId: process.env.PUSHER_APP_ID,
  key: process.env.PUSHER_KEY,
  secret: process.env.PUSHER_SECRET,
  cluster: process.env.PUSHER_CLUSTER,
});

exports.load = async (req, res, next, id) => {
  try {
    const notification = await Notification.findById(id);
    req.locals = { notification };
    return next();
  } catch (error) {
    return next(error);
  }
};

exports.create = async (req, res, next) => {
  const { ids } = req.body
  const anuncios = await Anuncio.find({ _id: { $in: ids }, userId: { $nin: [req.user.id] } });
  const teachers = anuncios.map(el => {
    if (el.userId != req.user.id) {
      return el.userId
    }
    return null;
  });

  const notification = new Notification({
    anuncios: anuncios,
    teachers: teachers,
    student: req.user.id,
    message: `
    ${req.user.name}, esta buscado anuncios con parámetros similares o iguales a los de un anuncio suyo
    `
  });
  await notification.save();
  try {
    pusher.trigger("notification", "newNotification", {
      _id: notification._id,
      message: notification.message,
      teachers: notification.teachers.slice(0, 2),
      studet: notification.studet
    });
  } catch (err) {
    console.log(err.message);
  }

  res.json({});
}

exports.send_promo = async (req, res, next) => {
  try {
    const notificationId = req.params.notificationId;
    const notification = await Notification.findOne({
      _id: notificationId
    });
    const notificationObj = new Notification({
      teachers: [req.user.id],
      student: notification.student,
      anuncios: [notification.anuncios[0]],
      message: `${req.user.name}, podría ser el profesor que está buscando y esta conectado en ese momento`
    });

    await notificationObj.save();
    pusher.trigger("notification", "showPromo", notificationObj);

    res.json({});
  } catch (error) {
    console.log(error)
  }
}

exports.accept_promo = async (req, res, next) => {
  try {
    const notificationId = req.params.notificationId;
    const notification = await Notification.findOne({
      _id: notificationId
    });
    const notificationObj = new Notification({
      teachers: notification.teachers,
      student: req.user.id,
      message: "Dirigete a tus mensajes para poder continuar con el contacto"
    });

    /** Initial conversation **/
    const message = new Message({
      sender: req.user.id, recipient: notification.teachers[0],
      text: "Buenas tardes profesor, vi que esta conectado y que su anuncio cumple con algunas de las cosas que estoy buscando, mande este mensaje para conocer mejor su perfil y ver si usted puede ayudarme"
    });
    await message.save();
    const chat = new Chat({
      anuncioId: notification.anuncios[0],
      participants: [req.user.id, notification.teachers[0]],
      messages: [message._id],
      wait: notification.teachers[0]
    });
    await chat.save();

    await notificationObj.save();
    pusher.trigger("notification", "acceptNotification", notificationObj);

    res.json({});
  } catch (error) {
    console.log(error);
    next(error);
  }
};
