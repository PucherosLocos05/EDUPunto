const httpStatus = require("http-status");
const Chat = require("../models/chat.model");
const Anuncio = require("../models/anuncios.model");
const Cita = require("../models/cita.model");
const Message = require("../models/message.model");
const Profile = require("../models/profile.model");
const Pusher = require("pusher");
const anuncioController = require("./anuncio.controller.js")

const pusher = new Pusher({
  appId: process.env.PUSHER_APP_ID,
  key: process.env.PUSHER_KEY,
  secret: process.env.PUSHER_SECRET,
  cluster: process.env.PUSHER_CLUSTER,
});

exports.load = async (req, res, next, id) => {
  try {
    const chat = await Chat.findById(id);
    req.locals = { chat };
    return next();
  } catch (error) {
    return next(error);
  }
};

exports.updateDate = async (req, res, next) => {
  try {
    const data = req.body;
    const user = req.user;
    const chatId = req.params.chatId;
    const chat = await Chat.findById(chatId)
      .populate("participants")
      .populate("cita")
      .populate("anuncioId")
      .populate({
        path: "messages",
        populate: ["recipient", "sender"],
      });
    const alumno = chat.participants.find((el) => el._id != user.id);

    const role = user.id == chat.anuncioId.userId ? "Profesor" : "Alumno";
    const verb = role == "Profesor" ? "dar" : "estar en";

    let text = `
      Gracias ${alumno.name} ${alumno.lastname} por interesarte en mi como ${role}, por otras razones, no puedo ${verb} nuestra primera clase el día que me pediste, el día que tengo disponible para la clase es la ${data.date} a las ${data.hour}, con una duración de ${data.duration} espero que estés de acuerdo con esto y podamos tener nuestra primera clase, espero tu respuesta.
El Asesor ${user.name} ${user.lastname}
    `;

    /* New Message */
    const message = new Message({
      sender: user.id,
      recipient: alumno._id,
      text,
    });
    await message.save();

    await Chat.updateOne(
      { _id: chat._id },
      { $push: { messages: message._id }, wait: alumno._id }
    );
    await Cita.updateOne(
      { _id: chat.cita._id },
      { duration: data.duration, date_at: data.date, hour: data.hour }
    );

    pusher.trigger("chat", "newChat", chatId);

    const chatObj = await Chat.findById(chatId)
      .populate("participants")
      .populate("cita")
      .populate("anuncioId")
      .populate({
        path: "messages",
        populate: ["recipient", "sender"],
      });
    res.status(httpStatus.CREATED);
    res.json(chatObj);
  } catch (error) {
    next(error);
  }
};

exports.confirm = async (req, res, next) => {
  try {
    const user = req.user;
    const chatId = req.params.chatId;
    const chat = await Chat.findById(chatId)
      .populate("participants")
      .populate("cita")
      .populate("anuncioId");
    const alumno = chat.participants.find((el) => el._id != user.id);
    const profile = await Profile.findOne({ userId: user.id });

    const date = new Date(chat.cita.date_at);
    const formattedDate = date.toISOString().substring(0, 10);

    let text = `
      Gracias ${alumno.name} ${alumno.lastname} por interesarte en mi como asesor, estoy feliz de aceptar tu solicitud de enseñanza, nuestra primera clase sería el ${formattedDate} a las ${chat.cita.hour} con una duración de ${chat.cita.duration}, recuerda que el costo de mi clase es de ${chat.anuncioId.precio}, puedes contactarme mediante
      <ul>
    `;

    if (profile && profile.tel) {
      text += `
        <li>Telefono: ${profile.tel}</li>
      `;
    }
    if (profile && profile.discord) {
      text += `
        <li>Discord: ${profile.discord}</li>
      `;
    }
    if (profile && profile.skyp) {
      text += `
        <li>Skype: ${profile.skype}</li>
      `;
    }

    text += `
      </ul>
      <br>
      espero tengas buen día y estoy entusiasmado por enseñarte. <br>
      El Asesor ${user.name} ${user.lastname}
    `;

    if (req.body.is_confirm_by_alumno) {
      text = `
        Me parece bien la fecha, hora y duración que propuso para que tengamos nuestra primera clase, espero que esta alianza y relación Asesor-Alumno, nos ayude a ambos y alcancemos nuestros objetivos.
    `;
    }

    /**Evaluate anuncio*/
    const anuncioObj = await Anuncio.findOne({ _id: chat.anuncioId })
    anuncioController.is_en_racha(anuncioObj)

    /* New Message */
    const message = new Message({
      sender: user.id,
      recipient: alumno._id,
      text,
    });
    await message.save();

    await Chat.updateOne(
      { _id: chat._id },
      { $push: { messages: message._id } }
    );
    await Cita.updateOne({ _id: chat.cita._id }, { status: 2 });

    /** For realtime **/
    pusher.trigger("chat", "newChat", chatId);

    const chatObj = await Chat.findById(chatId)
      .populate("participants")
      .populate("cita")
      .populate("anuncioId")
      .populate({
        path: "messages",
        populate: ["recipient", "sender"],
      });
    res.status(httpStatus.CREATED);
    res.json(chatObj);
  } catch (error) {
    next(error);
  }
};


exports.update = async (req, res, next) => {
  try {
    const user = req.user.transform();
    let { text, recipientId, send_location, address } = req.body;
    const chatId = req.params.chatId;
    const chat = await Chat.findById(chatId);

    if (send_location) {
      text += `<br><br><span>Dirección: ${address}</span>`;
    }
    console.log(address)

    const message = new Message({
      sender: user.id,
      recipient: recipientId,
      text,
    });
    await message.save();

    await Chat.updateOne(
      { _id: chat._id },
      { $push: { messages: message._id } }
    );

    const newMsg = await Message.findById(message._id).populate([
      "recipient",
      "sender",
    ]);

    try {
      await pusher.trigger("chat", "newChat", chatId);
    } catch (error) {
      console.log(error);
    }

    const chatObj = await Chat.findById(chatId)
      .populate("participants")
      .populate("cita")
      .populate("anuncioId")
      .populate({
        path: "messages",
        populate: ["recipient", "sender"],
      });
    res.status(httpStatus.CREATED);
    res.json(chatObj);
  } catch (error) {
    next(error);
  }
};

exports.list = async (req, res, next) => {
  const user = req.user.transform();
  try {
    const messages = await Chat.find({
      participants: { $in: [user.id] },
    })
      .populate("cita")
      .populate("anuncioId")
      .populate("participants")
      .populate({
        path: "messages",
        populate: ["recipient", "sender"],
      })
      .sort("-_id");

    res.status(httpStatus.OK);
    res.json(messages);
  } catch (error) {
    console.log(error);
    next(error);
  }
};

exports.decline = async (req, res, next) => {
  try {
    const data = req.body;
    console.log(data);
    const user = req.user;
    const chatId = req.params.chatId;
    const chat = await Chat.findById(chatId)
      .populate("participants")
      .populate("cita")
      .populate("anuncioId");
    const alumno = chat.participants.find((el) => el._id != user.id);
    let text = `
        Hola ${alumno.name} ${alumno.lastname}, lamentablemente no puedo el día que usted pide para la fecha y hora, viendo como no parece que lleguemos a un día acordado, dejare de molestarlo, lamento las molestias que le pude haber causado
    `;

    if (data.txt) {
      text = `
        Gracias ${alumno.name} ${alumno.lastname} por interesarte en mi como profesor, lamentablemente, no puedo aceptar tu solicitud por qué ${data.txt} <br>
Lamento muchos las molestias que esto pueda generarte y espero que encuentres alguien que pueda ayudarte.
El Asesor ${user.name} ${user.lastname}
    `;
    }

    /* New Message */
    const message = new Message({
      sender: user.id,
      recipient: alumno._id,
      text,
    });
    await message.save();

    await Chat.updateOne(
      { _id: chat._id },
      { $push: { messages: message._id }, wait: alumno._id }
    );
    await Cita.updateOne({ _id: chat.cita._id }, { status: 0 });

    /** For realtime **/
    pusher.trigger("chat", "newChat", chatId);

    const chatObj = await Chat.findById(chatId)
      .populate("participants")
      .populate("cita")
      .populate("anuncioId")
      .populate({
        path: "messages",
        populate: ["recipient", "sender"],
      });
    res.status(httpStatus.CREATED);
    res.json(chatObj);
  } catch (error) {
    next(error);
  }
};

exports.get = async (req, res, next) => {
  try {
    const chatId = req.params.chatId;

    const messages = await Chat.findById(chatId)
      .populate("cita")
      .populate("anuncioId")
      .populate("participants")
      .populate({
        path: "messages",
        populate: ["recipient", "sender"],
      })
      .sort("-_id");

    res.status(httpStatus.OK);
    res.json(messages);
  } catch (error) {
    console.log(error);
    next(error);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const chatId = req.params.chatId;
    await Chat.deleteOne({ _id: chatId })

    res.status(httpStatus.OK);
    res.json({});
  } catch (error) {
    console.log(error);
    next(error);
  }
};

exports.block = async (req, res, next) => {
  try {
    const chatId = req.params.chatId
    const chat = await Chat.findById(chatId);
    await Chat.updateOne(
      { _id: chat._id },
      { close_chat: true }
    );
    res.status(httpStatus.CREATED);
    res.json(chat);
  } catch (error) {
    next(error);
  }
}
