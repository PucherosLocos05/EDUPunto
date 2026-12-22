const URL = "/v1/profiles";

export const state = () => ({
});

export const mutations = {};

export const actions = {
  async list({ commit }) {
    return await this.$axios.get(`${URL}`);
  },
  async create({ commit }, payload) {
    return await this.$axios.post(URL, payload);
  },
  async get({ commit }, _id) {
    return await this.$axios.get(`${URL}/${_id}`);
  },
  async stats({ commit }, _id) {
    return await this.$axios.get(`${URL}/${_id}/stats`);
  },
  async update({ commit }, payload) {
    return await this.$axios.patch(`${URL}/${payload.userId}`, payload);
  },
};

