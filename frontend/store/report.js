const URL = "/v1/reports";

export const state = () => ({
});

export const mutations = {};

export const actions = {
  async can_report({ commit }, payload) {
    return await this.$axios.post(`${URL}/can-report`, payload);
  },
  async create({ commit }, payload) {
    return await this.$axios.post(URL, payload);
  },
};

