<template>
  <div class="">
    <Breadcrumb title="Inicio" :items="items" />
    <div class="row justify-content-between">
      <div class="col-12">
        <h2 class="fw-bold">Panel de control</h2>
        <p>Echemos un vistazo a tus actividades recientes</p>
      </div>
      <div class="col-md-4">
        <div class="w-100 mb-2">
          <User :user="$auth.user" />
        </div>
        <div class="w-100">
          <Card :header="false">
            <div class="w-100">
              <h4 class="fw-bold">Solicitudes de Clase</h4>
            </div>
            <alert-warning
              v-if="meetings.length < 1"
              error="No hay citas recientes"
            />
            <List>
              <ListItem
                v-for="(val, key) in meetings.slice(0, 5)"
                :key="key"
                :title="val.anuncioId.title"
                :description="formatDate(val.createdAt)"
              />
            </List>
          </Card>
        </div>
      </div>
      <div class="col-md-7">
        <div class="row">
          <div class="col-12">
            <h4 class="fw-bold">Anuncios Publicados</h4>
          </div>

          <b-skeleton-wrapper :loading="loading">
            <template #loading>
              <b-card>
                <b-skeleton width="85%"></b-skeleton>
                <b-skeleton width="55%"></b-skeleton>
                <b-skeleton width="70%"></b-skeleton>
              </b-card>
            </template>
            <b-alert
              v-if="anuncios.length < 1 && !loading"
              show
              variant="warning"
            >
              No Existen anuncios
            </b-alert>
            <div
              class="col-md-6 mt-4 mb-2"
              v-for="(val, key) in anuncios.slice(0, 4)"
              :key="key"
            >
              <NuxtLink :to="`/anuncio/${val._id}`">
                <AnuncioSimple :anuncio="val" />
              </NuxtLink>
            </div>
          </b-skeleton-wrapper>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "Profile",
  layout: "profile",
  data() {
    return {
      loading: false,
      anuncios: [],
      meetings: [],
      items: [
        {
          text: "Inicio",
          link: "/home",
        },
        {
          text: "Perfil",
          link: "",
        },
      ],
    };
  },
  mounted() {
    this.getAnuncios();
    this.getCitas();
  },
  methods: {
    async getCitas(query = null) {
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
    formatDate(dateAt) {
      const date = new Date(dateAt);
      return date.toISOString().substring(0, 10);
    },
    async getAnuncios(query = null) {
      this.loading = true;
      try {
        const query = { userId: this.$auth.user.id };
        const { data } = await this.$store.dispatch("anuncios/list", query);
        this.anuncios = data.anuncios;
        this.loading = false;
      } catch (error) {
        this.loading = false;
        console.log(error);
      }
    },
  },
};
</script>
