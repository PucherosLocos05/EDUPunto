<template>
  <div class="">
    <Breadcrumb title="Mis citas" :items="items" />
    <div class="row justify-content-between">
      <div
        class="col-md-7 p-2"
        style="max-height: 550px; overflow: hidden; overflow-y: scroll"
      >
        <alert-warning
          v-if="meetings.length < 1"
          error="No tienes citas pendientes"
        />
        <template v-for="(val, key) in meetings" v-if="meetings.length > 0">
          <MeetingCard :key="key" :meeting="val" />
        </template>
      </div>
      <div class="col-md-5">
        <CardUser :user="$auth.user" />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "Meeting",
  layout: "alumno",
  data() {
    return {
      meetings: [],
      items: [
        {
          text: "Inicio",
          link: "/home",
        },
        {
          text: "Mis citas",
          link: "",
        },
      ],
    };
  },
  mounted() {
    this.getAnuncios();
  },
  methods: {
    async getAnuncios(query = null) {
      this.loading = true;
      try {
        const query = { userId: this.$auth.user.id };
        const { data } = await this.$store.dispatch("cita/list", query);
        this.meetings = data;
        this.loading = false;
      } catch (error) {
        this.loading = false;
        console.log(error);
      }
    },
  },
};
</script>
