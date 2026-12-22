<template>
  <div class="">
    <div class="d-flex flex-column flex-column-fluid container-fluid">
      <div class="content flex-column-fluid">
        <template v-if="user">
          <CardProfile :user="user" :reports="reports" />
        </template>
        <div class="container">
          <template v-if="!profile && user && user.certifications.length > 0">
            <h3 class="fw-bold my-2">Mis certificaciones</h3>
            <div class="row">
              <div
                class="col-md-3"
                v-for="(file, key) in user.certifications"
                :key="key"
              >
                <Document :url="file" />
              </div>
            </div>
          </template>
          <template v-if="profile && profile.certifications.length > 0">
            <h3 class="fw-bold my-2">Mis certificaciones</h3>
            <div class="row">
              <div
                class="col-md-3"
                v-for="(file, key) in profile.certifications"
                :key="key"
              >
                <Document :url="file" />
              </div>
            </div>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  layout: "app",
  asyncData({ route, params }) {
    const { id } = route.params;

    return {
      id,
    };
  },
  data() {
    return {
      user: null,
      profile: null,
      reports: null,
    };
  },
  async mounted() {
    const { data } = await this.$store.dispatch("user/get", this.id);
    this.user = data;
    this.getProfile();
  },
  methods: {
    async getProfile() {
      try {
        const { data } = await this.$store.dispatch(
          "profile/get",
          this.user.id
        );
        this.profile = data.profile;
        this.reports = data.reports;
      } catch (err) {
        console.log(err);
      }
    },
  },
};
</script>
