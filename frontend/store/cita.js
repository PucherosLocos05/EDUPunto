const URL = "/v1/citas";

export const state = () => ({
});

export const mutations = {};

export const actions = {
  async list({ commit }, payload) {
    return await this.$axios.get(URL, payload);
  },
  async create({ commit }, payload) {
    return await this.$axios.post(URL, payload);
  },
  async get({ commit }, payload) {
    return await this.$axios.get(URL, `${URL}/${payload.id}`);
  },
  async getImpacto({ commit }, payload) {
    return await this.$axios.get(URL, `${URL}/${payload.id}/analytics`);
  },
  async update({ commit }, payload) {
    return await this.$axios.put(`${URL}/${payload.id}`, payload);
  },
};

