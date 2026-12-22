const URL = "/v1/anuncios";

export const state = () => ({
  types_clases: [
    { value: null, text: "Formas de tener la clase", },
    { value: "Presencial", text: "Presencial", },
    { value: "En linea", text: "En linea", },
  ],
  materias: [
    { value: null, text: "Materia del anuncio", },
    { value: "Ingles", text: "Ingles" },
    { value: "Matemáticas ", text: "Matemáticas " },
    { value: "Quimica", text: "Quimica" },
    { value: "Frances", text: "Frances" },
    { value: "Fisica", text: "Fisica" },
    { value: "Historia", text: "Historia" },
    { value: "Guitarra", text: "Guitarra" },
    { value: "Español", text: "Español" },
    { value: "Alemán ", text: "Alemán " },
    { value: "Dibujo", text: "Dibujo" },
    { value: "Algebra", text: "Algebra" },
    { value: "Aritmética", text: "Aritmética" },
    { value: "Asesor de Carrera", text: "Asesor de Carrera" },
    { value: "Ajedrez", text: "Ajedrez" },
    { value: "Biología", text: "Biología" },
    { value: "Bioquímica", text: "Bioquímica" },
    { value: "Bases de Datos", text: "Bases de Datos" },
    { value: "Calculo", text: "Calculo" },
    { value: "Calculo Integral", text: "Calculo Integral" },
    { value: "Compresión Lectora", text: "Compresión Lectora" },
    { value: "Diseño Grafico", text: "Diseño Grafico" },
    { value: "Derecho Civil", text: "Derecho Civil" },
    { value: "Dibujo Técnico", text: "Dibujo Técnico" },
    { value: "Español y Literatura", text: "Español y Literatura" },
    { value: "Estadística", text: "Estadística" },
    { value: "Excel", text: "Excel" },
    { value: "Física", text: "Física" },
    { value: "Filosofía", text: "Filosofía" },
    { value: "Fotografía", text: "Fotografía" },
    { value: "Geometría", text: "Geometría" },
    { value: "Geografía", text: "Geografía" },
    { value: "Gramática", text: "Gramática" },
    { value: "Historia", text: "Historia" },
    { value: "HTML", text: "HTML" },
    { value: "Informatica", text: "Informatica" },
    { value: "Italiano", text: "Italiano" },
    { value: "JavaScript", text: "JavaScript" },
    { value: "Java", text: "Java" },
    { value: "Japones", text: "Japones" },
    { value: "Karate", text: "Karate" },
    { value: "Kung-Fu", text: "Kung-Fu" },
    { value: "Lectura", text: "Lectura" },
    { value: "Lógica", text: "Lógica" },
    { value: "League of Legends", text: "League of Legends" },
    { value: "Metodología", text: "Metodología" },
    { value: "Medicina", text: "Medicina" },
    { value: "Marketing", text: "Marketing" },
    { value: "Natación", text: "Natación" },
    { value: "Programación ", text: "Programación " },
    { value: "Pintura", text: "Pintura" },
    { value: "Psicología", text: "Psicología" },
    { value: "Química", text: "Química" },
    { value: "Ruso", text: "Ruso" },
    { value: "SQL", text: "SQL" },
    { value: "Sistemas operativos", text: "Sistemas operativos" },
    { value: "Trigonometría", text: "Trigonometría" },
    { value: "Técnicas de Estudio", text: "Técnicas de Estudio" },
    { value: "Violin", text: "Violin" },
    { value: "Videojuegos", text: "Videojuegos" },
    { value: "Word", text: "Word" },
    { value: "XML", text: "XML" },
    { value: "Zumba", text: "Zumba" },
    { value: "Otros", text: "Otros" },
  ],
  niveles: [
    "Básico",
    "Intermedio",
    "Avanzado",
  ],
  tiempos_respuesta: [
    "Menos de 3 horas",
    "Menos de 1 días",
    "Menos de 3 días",
  ],
});

export const actions = {
  async create({ commit }, payload) {
    return await this.$axios.post(URL, payload);
  },
  async addComment({ commit }, payload) {
    return await this.$axios.post(`${URL}/${payload._id}/add-comment`, payload);
  },
  async get({ commit }, _id) {
    return await this.$axios.get(`${URL}/${_id}`);
  },
  async getImpacto({ commit }, _id) {
    return await this.$axios.get(`${URL}/${_id}/analytics`);
  },
  async getLinearGraph({ commit }, payload) {
    return await this.$axios.post(`${URL}/${payload._id}/graphs`, payload);
  },
  async delete({ commit }, _id) {
    return await this.$axios.delete(`${URL}/${_id}`);
  },
  async en_racha({ commit }, payload) {
    return await this.$axios.get(`${URL}/en-racha`);
  },
  async en_racha_home({ commit }, payload) {
    return await this.$axios.get(`${URL}/en-racha-home`);
  },
  async recomendados({ commit }, payload) {
    return await this.$axios.get(`${URL}/recomendados`);
  },
  async list({ commit }, payload) {
    const query = Object.entries(payload)
      .filter(([key, val]) => val != null && val !== 0 && val !== "")
      .map(([key, val]) => `${encodeURIComponent(key)}=${encodeURIComponent(val)}`)
      .join('&');

    return await this.$axios.get(`${URL}/list?${query}`);
  },
  async update({ commit }, payload) {
    delete payload.createdAt
    return await this.$axios.patch(`${URL}/${payload.id}`, payload);
  }
}

