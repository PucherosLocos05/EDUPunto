<template>
  <div>
    <div class="container">
      <Breadcrumb title="Inicio" :items="items" />
      <div class="row mt-4">
        <div class="col-md-9 mb-8">
          <form @submit.prevent="search()">
            <Card :header="false" :footer="true">
              <h1 class="text-dark mb-7 text-center">
                ¿Qué vamos aprender hoy?
              </h1>
              <div class="separator separator-dashed mb-9"></div>
              <div class="row">
                <!-- Buscador -->
                <div class="col-12">
                  <div class="row">
                    <div class="col-md-6">
                      <div class="row align-items-end">
                        <div class="w-full">
                          <form-group
                            :validations="$v.form.materia"
                            class="form-group"
                          >
                            <div slot-scope="{ errors, invalid }">
                              <div>
                                <b-select
                                  v-model="form.materia"
                                  :options="materias"
                                  class="form-select form-select-lg form-select-solid py-4 h-100 custom-select"
                                />
                              </div>
                              <small
                                class="form-text text-danger"
                                v-for="(error, key) in errors"
                                :key="key"
                                >{{ error }}</small
                              >
                            </div>
                          </form-group>
                        </div>

                        <template v-if="form.type_class == 'Presencial'">
                          <div class="w-full mb-2">
                            <form-group
                              :validations="$v.form.state"
                              class="form-group"
                            >
                              <div slot-scope="{ errors, invalid }">
                                <div>
                                  <b-select
                                    v-model="form.state"
                                    :options="estados"
                                    class="form-select form-select-lg form-select-solid py-4 h-100 custom-select"
                                  />
                                </div>
                                <small
                                  class="form-text text-danger"
                                  v-for="(error, key) in errors"
                                  :key="key"
                                  >{{ error }}</small
                                >
                              </div>
                            </form-group>
                          </div>
                        </template>
                      </div>
                    </div>
                    <div class="col-md-6">
                      <div class="w-full mb-2">
                        <form-group
                          :validations="$v.form.type_class"
                          class="form-group"
                        >
                          <div slot-scope="{ errors, invalid }">
                            <div>
                              <b-select
                                v-model="form.type_class"
                                :options="formas_clases"
                                class="form-select form-select-lg form-select-solid py-4 h-100 custom-select"
                              />
                            </div>
                            <small
                              class="form-text text-danger"
                              v-for="(error, key) in errors"
                              :key="key"
                              >{{ error }}</small
                            >
                          </div>
                        </form-group>
                      </div>
                      <div
                        class="w-full"
                        v-if="
                          form.state !== null && form.type_class == 'Presencial'
                        "
                      >
                        <form-group
                          :validations="$v.form.municipaly"
                          class="form-group"
                        >
                          <div slot-scope="{ errors, invalid }">
                            <div>
                              <b-select
                                v-model="form.municipaly"
                                :options="municipios"
                                class="form-select form-select-lg form-select-solid py-4 h-100 custom-select"
                              />
                            </div>
                            <small
                              class="form-text text-danger"
                              v-for="(error, key) in errors"
                              :key="key"
                              >{{ error }}</small
                            >
                          </div>
                        </form-group>
                      </div>
                    </div>
                  </div>
                </div>
                <!-- End Buscador -->
              </div>
              <template #footer>
                <Button type="submit">Buscar anuncios</Button>
              </template>
            </Card>
          </form>
        </div>
        <!-- Menu -->
        <div class="col-md-3">
          <UserSidebar />
        </div>
        <!-- Menu -->
      </div>
      <div class="row mt-4 mb-8">
        <div class="col-md-12 mb-2">
          <h3 class="text-dark mb-7">Profesores recomendados para ti</h3>
          <div class="separator separator-dashed mb-9"></div>
        </div>

        <b-skeleton-wrapper :loading="loading">
          <template #loading>
            <div class="row mb-2">
              <div class="col" v-for="i in 5">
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
          <div class="col-12" v-if="anuncios_recomendados.length < 1">
            <AlertWarning error="No existen profesores recomendados" />
          </div>
          <template
            v-if="anuncios_recomendados"
            v-for="(val, key) in anuncios_recomendados.slice(0, 5)"
          >
            <NuxtLink
              v-if="val"
              :to="`/anuncio/${val._id}`"
              :key="key"
              class="text-dark mb-2"
              :class="anuncios_recomendados.length > 3 ? 'col' : 'col-md-3'"
            >
              <AnuncioSimple :anuncio="val" />
            </NuxtLink>
          </template>
        </b-skeleton-wrapper>
      </div>

      <div class="row mt-3">
        <div class="col-md-12 mb-3">
          <NuxtLink to="/en-racha">
            <h3 class="text-dark mb-7">Profesores en racha</h3>
          </NuxtLink>
          <div class="separator separator-dashed mb-9"></div>
        </div>
        <b-skeleton-wrapper :loading="loadingEnRacha">
          <template #loading>
            <div class="row mb-2">
              <div class="col" v-for="i in 5">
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

          <div
            class="col-12"
            v-if="
              anuncios_racha && anuncios_racha.length < 1 && !loadingEnRacha
            "
          >
            <AlertWarning error="No existen profesores en racha" />
          </div>

          <div class="row" v-if="anuncios_racha">
            <template v-for="(val, key) in anuncios_racha.slice(0, 5)">
              <NuxtLink
                :to="`/anuncio/${val._id}`"
                :key="key"
                class="text-dark mb-2"
                :class="anuncios_racha.length > 3 ? 'col' : 'col-md-3'"
              >
                <AnuncioSimple :anuncio="val" />
              </NuxtLink>
            </template>
          </div>
        </b-skeleton-wrapper>
      </div>
    </div>
  </div>
</template>

<script>
import Swal from "sweetalert2";
import { required, requiredIf } from "vuelidate/lib/validators";

export default {
  layout: "app",
  data() {
    return {
      items: [
        {
          text: "Inicio",
          link: "",
        },
      ],
      anuncios: [],
      anuncios_racha: [],
      anuncios_recomendados: [],
      loading: false,
      loadingEnRacha: false,
      form: {
        materia: null,
        type_class: null,
        state: null,
        municipaly: null,
      },
    };
  },
  validations: {
    form: {
      materia: { required: (value) => !!value },
      type_class: { required: (value) => !!value },
      state: {
        requiredIf: requiredIf(function () {
          return this.form.type_class === "Presencial";
        }),
      },
      municipaly: {
        requiredIf: requiredIf(function () {
          return this.form.type_class === "Presencial";
        }),
      },
    },
  },
  computed: {
    materias() {
      return this.$store.state.anuncios.materias;
    },
    formas_clases() {
      return this.$store.state.anuncios.types_clases;
    },
    tyep_clases() {
      return this.$store.state.anuncios.types_clases;
    },
    estados() {
      return this.$store.state.states.estados;
    },
    municipios() {
      const estados = this.$store.state.states.municipalities;
      if (!this.form.state) {
        return [];
      }
      console.log(this.capitalize(this.form.state.toLowerCase()));
      return estados[0][this.capitalize(this.form.state.toLowerCase())];
    },
  },
  async mounted() {
    this.getEnRacha();
    this.getRecomendados();

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(this.getLocation);
    } else {
      Swal.fire(
        "Atención",
        "La geolocalización ha sido desactivada.",
        "success"
      );
    }
  },
  methods: {
    async getLocation(position) {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;
      const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=18&addressdetails=1`;
      const response = await fetch(url);
      const data = await response.json();
      this.form.state = data.address.state.toUpperCase();
      this.form.municipaly = data.address.city ?? data.address.county;
    },
    capitalize(word) {
      return word
        .split(" ")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");
    },
    async search() {
      this.$v.$touch();
      if (this.$v.$error) {
        return;
      }
      if (this.form.type_class != "Presencial") {
        this.form.state = "";
        this.form.municipaly = "";
      }
      const query = Object.entries(this.form)
        .filter(([key, val]) => val != null)
        .map(
          ([key, val]) =>
            `${encodeURIComponent(key)}=${encodeURIComponent(val)}`
        )
        .join("&");
      this.$router.push(`/results?${query}`);
    },
    async getRecomendados() {
      this.loading = true;
      try {
        const { data } = await this.$store.dispatch("anuncios/recomendados");
        this.anuncios_recomendados = data.anuncios_recomendados;
        this.loading = false;
      } catch (error) {
        this.loading = false;
        console.log(error);
      }
    },
    async getEnRacha() {
      this.loadingEnRacha = true;
      try {
        const { data } = await this.$store.dispatch("anuncios/en_racha");
        this.anuncios_racha = data.en_racha;
        this.loadingEnRacha = false;
      } catch (error) {
        this.loadingEnRacha = false;
        console.log(error);
      }
    },
  },
};
</script>
