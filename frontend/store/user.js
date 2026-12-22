const URL = "/v1/users";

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
  async status({ commit }, _id) {
    return await this.$axios.get(`${URL}/${_id}/status`);
  },
  async update({ commit }, payload) {
    return await this.$axios.put(`${URL}/${payload.userId}`, payload);
  },
  async delete({ commit }, payload) {
    return await this.$axios.delete(`${URL}/${payload}`);
  },
  async updatePassword({ commit }, payload) {
    return await this.$axios.put(`${URL}/${payload.userId}/update-password`, payload);
  },
};

