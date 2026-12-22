<template>
  <div class="row py-8">
    <template v-if="status == 'Asesor'">
      <div class="col-md-4">
        <ProgressCard
          title="Aceptar 5 solicitudes de enseñanza"
          :value="totalCitas"
          :max="5"
        ></ProgressCard>
      </div>
      <div class="col-md-4">
        <ProgressCard
          title="Recibe 3 comentarios"
          :value="totalReviews"
          :max="3"
        ></ProgressCard>
      </div>
      <div class="col-md-4">
        <ProgressCard
          title="Recibe 3 reseñas"
          :value="totalReviews"
          :max="3"
        ></ProgressCard>
      </div>
    </template>
    <template v-if="status == 'Asesor verificado'">
      <div class="col-md-4">
        <ProgressCard
          title="Aceptar 10 solicitudes de enseñanza "
          :value="totalCitas"
          :max="10"
        ></ProgressCard>
      </div>
      <div class="col-md-4">
        <ProgressCard
          title="Recibir 6 comentarios"
          :value="totalReviews"
          :max="6"
        ></ProgressCard>
      </div>
      <div class="col-md-4">
        <ProgressCard
          title="Recibir 6 reseñas"
          :value="totalReviews"
          :max="6"
        ></ProgressCard>
      </div>
    </template>
    <template v-if="status == 'Asesor recomendado'">
      <div class="col-md-4">
        <ProgressCard
          title="Aceptar 25 solicitudes de enseñanza "
          :value="totalCitas"
          :max="25"
        ></ProgressCard>
      </div>
      <div class="col-md-4">
        <ProgressCard
          title="Recibir 10 comentarios"
          :value="totalReviews"
          :max="10"
        ></ProgressCard>
      </div>
      <div class="col-md-4">
        <ProgressCard
          title="Recibir 10 reseñas"
          :value="totalReviews"
          :max="10"
        ></ProgressCard>
      </div>
    </template>
  </div>
</template>

<script>
export default {
  data() {
    return {
      totalAnuncios: 0,
      totalCitas: 0,
      totalReviews: 0,
      status: "",
    };
  },
  mounted() {
    this.getStatus();
    this.load();
  },
  methods: {
    async getStatus() {
      try {
        const { data } = await this.$store.dispatch(
          "user/status",
          this.$auth.user.id
        );

        this.status = data.statusAsesor;
      } catch (err) {
        console.log(err);
      }
    },
    async load() {
      this.loading = true;
      try {
        const { data } = await this.$store.dispatch(
          "profile/stats",
          this.$auth.user.id
        );

        this.totalAnuncios = data.totalAnuncios;
        this.totalReviews = data.total;
        this.totalCitas = data.totalCitas;
      } catch (error) {
        this.loading = false;
        console.log(error);
      }
    },
  },
};
</script>
