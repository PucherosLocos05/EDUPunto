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
                v-for="(val, key) in meetings"
                :key="key"
                title="Solicitud"
                description="Solicitud de cita"
              />
            </List>
          </Card>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "Profile",
  layout: "alumno",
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
