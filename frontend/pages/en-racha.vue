<template>
  <div>
    <div class="container">
      <Breadcrumb title="Inicio" :items="items" />
      <div class="row mt-3">
        <div class="col-md-12 mb-3">
          <h3 class="text-dark mb-7">Profesores en racha</h3>
          <div class="separator separator-dashed mb-9"></div>
        </div>
        <div
          class="col-12"
          v-if="anuncios_racha && anuncios_racha.length < 1 && !loading"
        >
          <AlertWarning error="No existen profesores en racha" />
        </div>

        <b-skeleton-wrapper :loading="loading">
          <template #loading>
            <div class="row mb-2">
              <div class="col-md-3 mb-8" v-for="i in 6">
                <b-card no-body img-top>
                  <b-skeleton-img card-img="top" aspect="3:1"></b-skeleton-img>
                  <b-card-body>
                    <b-skeleton width="45%"></b-skeleton>
                    <b-skeleton width="85%"></b-skeleton>
                  </b-card-body>
                </b-card>
              </div>
            </div>
          </template>

          <div class="row" v-if="anuncios_racha">
            <template v-for="(val, key) in anuncios_racha">
              <div class="col-md-3 p-2" :key="key" v-if="val.en_racha">
                <NuxtLink
                  :to="`/anuncio/${val._id}`"
                  :key="key"
                  class="col-md-3 text-dark mb-2"
                >
                  <AnuncioSimple :anuncio="val" />
                </NuxtLink>
              </div>
            </template>
          </div>
        </b-skeleton-wrapper>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  layout: "app",
  data() {
    return {
      items: [
        {
          text: "Inicio",
          link: "/home",
        },
        {
          text: "Profesores en racha",
          link: "",
        },
      ],
      anuncios_racha: [],
      loading: false,
    };
  },
  async mounted() {
    try {
      this.loading = true;
      const { data } = await this.$store.dispatch("anuncios/en_racha");
      this.anuncios_racha = data.en_racha;
      this.loading = false;
    } catch (err) {
      this.loading = false;
      console.log(err);
      alert("Ocurrio un error inesperado");
    }
  },
};
</script>
