const URL = "/v1/chats";

export const state = () => ({
});

export const mutations = {};

export const actions = {
  async create({ commit }, payload) {
    return await this.$axios.put(`${URL}/${payload.chatId}`, payload);
  },
  async senPromo({ commit }, payload) {
    return await this.$axios.post(`${URL}/send-promo/${payload.notificationId}`, payload);
  },
  async decline({ commit }, payload) {
    return await this.$axios.put(`${URL}/${payload.chatId}/decline`, payload);
  },
  async block({ commit }, payload) {
    return await this.$axios.put(`${URL}/${payload.chatId}/block`);
  },
  async remove({ commit }, payload) {
    return await this.$axios.delete(`${URL}/${payload}`);
  },
  async updateDate({ commit }, payload) {
    return await this.$axios.put(`${URL}/${payload.chatId}/update-date`, payload);
  },
  async confirmCita({ commit }, payload) {
    return await this.$axios.put(`${URL}/${payload.chatId}/confirm`, payload);
  },
  async list({ commit }, payload) {
    return await this.$axios.get(URL, payload);
  },
  get({ commit }, payload) {
    return this.$axios.get(URL, `${URL}/${payload.id}`);
  },
};

