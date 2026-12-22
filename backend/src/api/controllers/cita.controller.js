const httpStatus = require('http-status');
const Anuncio = require('../models/anuncios.model');
const Cita = require('../models/cita.model');
const User = require('../models/user.model');
const Profile = require('../models/profile.model');
const Message = require('../models/message.model');
const Chat = require('../models/chat.model');
const Pusher = require('pusher');
const moment = require('moment-timezone');

const pusher = new Pusher({
  appId: process.env.PUSHER_APP_ID,
  key: process.env.PUSHER_KEY,
  secret: process.env.PUSHER_SECRET,
  cluster: process.env.PUSHER_CLUSTER
});

exports.load = async (req, res, next, id) => {
  try {
    const cita = await Cita.findById(id);
    req.locals = { cita };
    return next();
  } catch (error) {
    return next(error);
  }
};

exports.create = async (req, res, next) => {
  const { from, to, anuncioId } = req.body;
  try {
    const userId = req.user;
    const currentUser = await User.findById(userId);
    const anuncio = await Anuncio.findById(anuncioId);
    const cita = new Cita(req.body);
    await cita.save();

    const date = new Date(cita.date_at);
    const formattedDate = date.toISOString().substring(0, 10);

    let text = `
        Hola, Mucho gusto, Mi nombre es 
        <strong>${currentUser.name} ${currentUser.lastname}</strong> Vi tu anuncio de <strong>${anuncio.title}</strong> - y estoy muy interesado.<br>
        <ul>
          <li>La clase es para ${req.body.class_is_for}</li>
          <li>La clase seria en ${req.body.type_class}</li>
          <li>Me gustaría que nuestra primera clase fuera el ${formattedDate} a las ${req.body.hour}<br></li>
          <li>La duración es de ${req.body.duration}<br></li>
          <li>Puedes contactarme mediante ${req.body.tel}</li>
        </ul>
        Espero aprender mucho de ti.<br>
        Espero su pronta respuesta.<br>
      `;

    /** Initial conversation **/
    const message = new Message({
      sender: from.userId, recipient: to.userId,
      text: text
    });
    await message.save();
    const chat = new Chat({
      cita: cita._id,
      anuncioId: anuncioId,
      participants: [from.userId, to.userId],
      messages: [message._id],
      wait: to.userId
    });
    await chat.save();

    /** For realtime **/
    try {
      await pusher.trigger('chat', 'newChat', chat._id);
    } catch (error) {
      console.log(error)
      res.json(error);
    }

    res.status(httpStatus.CREATED);
    res.json(chat);
  } catch (error) {
    console.log(error)
    res.json(error);
    next(error);
  }
};

exports.get = async (req, res, next) => {
  try {
    const citaId = req.params.citaId;
    const citaObj = await Cita.findById(citaId);
    const user = await User.findById(citaObj.userId);
    const profile = await Profile.findOne({ userId: user._id });

    res.status(httpStatus.OK);
    res.json({ cita: citaObj.transform(), user: user.transform(), profile: profile.transform() });
  } catch (error) {
    console.log(error);
    next(error);
  }
};

exports.update = async (req, res, next) => {
  try {
    const citaId = req.params.citaId;
    await Cita.updateOne({ _id: citaId }, req.body);

    if (req.body.status == 0) {
      const chat = await Chat.findOne({ cita: req.body._id })
      if (chat) {
        await pusher.trigger('chat', 'newChat', chat._id);
      }
    }

    res.status(httpStatus.OK);
    res.json({});
  } catch (error) {
    console.log(error);
    next(error);
  }
};

exports.list = async (req, res, next) => {
  try {
    const citas = await Cita.find({
      '$or': [{ 'to.userId': req.user._id },
      { 'from.userId': req.user._id }]
    })
      .populate('anuncioId')
      .sort({ _id: -1 });

    const citasObj = citas.map(el => {
      const date = new Date(el.date_at);
      const formattedDate = date.toISOString().substring(0, 10);

      return {
        ...el._doc,
        formattedDate
      }
    })
    console.log(citasObj[0])

    res.status(httpStatus.OK);
    res.json(citasObj);
  } catch (error) {
    console.log(error);
    next(error);
  }
};
