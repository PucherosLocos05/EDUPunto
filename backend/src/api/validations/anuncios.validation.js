const Joi = require('joi');

module.exports = {
  createAnuncio: {
    body: {
      title: Joi.required(),
      about: Joi.required(),
      tiempo_respuesta: Joi.required(),
      nivel: Joi.required(),
      precio: Joi.required(),
      materia: Joi.required(),
      type_class: Joi.required(),
    },
  },
};
