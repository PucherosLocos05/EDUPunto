const URL = "/v1/notifications";

export const state = () => ({
});

export const mutations = {};

export const actions = {
  async create({ commit }, payload) {
    return await this.$axios.post(`${URL}`, payload);
  },
  async sendPromo({ commit }, payload) {
    return await this.$axios.post(`${URL}/${payload._id}/send-promo`, payload);
  },
  async accept_promo({ commit }, payload) {
    return await this.$axios.post(`${URL}/${payload._id}/accept-promo`, payload);
  },
};

