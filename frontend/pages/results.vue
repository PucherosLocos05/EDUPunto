<template>
  <div class="container mt-5">
    <div class="page-title d-flex flex-column me-3 w-100 py-8">
      <h1 class="d-flex text-dark fw-bold my-1 fs-3">Resultados</h1>
      <ul
        v-if="items && items.length > 0"
        class="breadcrumb breadcrumb-dot fw-semibold text-gray-600 fs-7 my-1"
      >
        <li class="breadcrumb-item text-gray-600">
          <span
            class="text-gray-600 text-hover-primary"
            @click="createNotification"
          >
            Inicio
          </span>
        </li>
        <template v-for="(item, key) in items">
          <BreadcrumbItem :item="item" @key="key" />
        </template>
      </ul>
    </div>

    <div class="row flex-start">
      <div class="col-md-6">
        <Card classHeader="card-header align-items-center border-0 mt-4">
          <template #header>
            <h3 class="card-title align-items-start flex-column">
              <span class="fw-bold text-dark">Anuncios encontrados</span>
            </h3>
          </template>
          <div class="row">
            <div class="col-12" style="height: 500px; overflow-y: scroll">
              <b-skeleton-wrapper :loading="loading">
                <template #loading>
                  <div class="row mb-2" v-for="i in 3">
                    <b-col>
                      <b-skeleton-img no-aspect height="80px" />
                    </b-col>
                    <b-col>
                      <b-skeleton width="45%"></b-skeleton>
                      <b-skeleton width="85%"></b-skeleton>
                    </b-col>
                  </div>
                </template>
                <b-alert v-if="anuncios.length < 1" show variant="warning">
                  No Existen anuncios
                </b-alert>
                <template v-for="(val, key) in anuncios">
                  <NuxtLink
                    :to="`/anuncio/${val._id}`"
                    :key="key"
                    class="w-100 mt-4 text-dark w-100 mb-2"
                  >
                    <CardAnuncio :anuncio="val" />
                  </NuxtLink>
                </template>
              </b-skeleton-wrapper>
            </div>
          </div>
        </Card>
      </div>
      <!-- Form section -->
      <div class="col-md-6">
        <form @submit.prevent="search(form)">
          <Card :header="false" :footer="true">
            <div class="w-100">
              <h2 class="text-dark mb-2 text-center">¿Demaciados anuncios?</h2>
              <p class="text-muted fw-semibold d-block pt-1 text-center">
                Prueba este buscador para encontrar profesores mas a tu medida.
              </p>
              <div class="separator separator-dashed mb-9"></div>
            </div>
            <!-- form -->
            <div class="row mt-5">
              <div class="col-md-6">
                <div class="w-full mb-2">
                  <form-group :validations="$v.form.materia" class="form-group">
                    <div slot-scope="{ errors, invalid }">
                      <div>
                        <b-select
                          v-model="form.materia"
                          :options="materias"
                          class="form-select form-select-lg form-select-solid py-4 h-100 custom-select"
                        ></b-select>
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
                  <div class="w-full">
                    <form-group :validations="$v.form.state" class="form-group">
                      <div slot-scope="{ errors, invalid }">
                        <div>
                          <b-select
                            v-model="form.state"
                            :options="estados"
                            class="form-select form-select-lg form-select-solid py-4 h-100 custom-select"
                          ></b-select>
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
                          :options="types_clases"
                          class="form-select form-select-lg form-select-solid py-4 h-100 custom-select"
                        ></b-select>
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
                  v-if="form.type_class == 'Presencial' && form.state !== ''"
                >
                  <div>
                    <b-select
                      v-model="form.municipaly"
                      :options="municipios"
                      class="form-select form-select-lg form-select-solid py-4 h-100 custom-select"
                    ></b-select>
                  </div>
                </div>
              </div>
              <div class="col-md-12 mt-4 px-5 mb-9">
                <div>
                  <label for="range-1">Precio</label>
                  <div
                    class="d-flex justify-content-start align-items-center gap-2"
                  >
                    <div style="width: 90%">
                      <b-form-input
                        v-model="form.precio"
                        type="range"
                        min="100"
                        max="500"
                      ></b-form-input>
                    </div>
                    <span> $ {{ form.precio }} </span>
                  </div>
                </div>
              </div>
              <div class="separator separator-dashed mb-9"></div>
              <div class="col-md-6">
                <label for=""
                  >Nivel:
                  {{ form.nivel }}
                </label>
                <div class="w-100 py-1" v-for="(nivel, key) in niveles">
                  <b-form-checkbox
                    v-model="form.nivel"
                    :value="nivel"
                    unchecked-value=""
                  >
                    {{ nivel }}
                  </b-form-checkbox>
                </div>
              </div>
              <div class="col-md-6">
                <label for="">Tiempo de respuesta</label>
                <div
                  class="w-100 py-1"
                  v-for="(tiempo_respuesta, key) in tiempos_respuesta"
                >
                  <b-form-checkbox
                    v-model="form.tiempo_respuesta"
                    :value="tiempo_respuesta"
                    unchecked-value=""
                  >
                    {{ tiempo_respuesta }}
                  </b-form-checkbox>
                </div>
              </div>
            </div>
            <!-- form -->
            <template #footer>
              <Button type="submit">Buscar</Button>
            </template>
          </Card>
        </form>
      </div>
      <!-- Form section -->
    </div>
  </div>
</template>

<script>
import Swal from "sweetalert2";
import {
  required,
  requiredIf,
  minLength,
  maxLength,
} from "vuelidate/lib/validators";

export default {
  layout: "app",
  data() {
    return {
      anuncios: [],
      query: null,
      loading: false,
      items: [
        {
          text: "Resultados",
          link: "",
        },
      ],
      form: {
        materia: null,
        type_class: null,
        state: null,
        municipaly: null,
        precio: 100,
        tiempo_respuesta: "",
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
    niveles() {
      return this.$store.state.anuncios.niveles;
    },
    tiempos_respuesta() {
      return this.$store.state.anuncios.tiempos_respuesta;
    },
    materias() {
      return this.$store.state.anuncios.materias;
    },
    formas_clases() {
      return this.$store.state.anuncios.types_clases;
    },
    types_clases() {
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
      return estados[0][this.capitalize(this.form.state.toLowerCase())];
    },
  },
  mounted() {
    this.load();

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
    async createNotification() {
      this.loading = true;
      try {
        if (this.anuncios.length > 0) {
          const ids = this.anuncios.map((el) => el._id);
          await this.$store.dispatch("notifications/create", {
            ids: ids,
          });
        }
        this.$router.push("/home");
      } catch (error) {
        this.loading = false;
        console.log(error);
      }
    },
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
    async load(query = null) {
      this.loading = true;
      try {
        this.query = query ?? this.$route.query;
        const { data } = await this.$store.dispatch(
          "anuncios/list",
          this.query
        );
        this.anuncios = data.anuncios;
        this.loading = false;
      } catch (error) {
        this.loading = false;
        console.log(error);
      }
    },
    async search(query = null) {
      this.$v.$touch();
      if (this.$v.$error) {
        return;
      }

      if (this.form.type_class != "Presencial") {
        this.form.state = "";
        this.form.municipaly = "";
      }

      this.loading = true;
      try {
        this.query = query ?? this.$route.query;
        this.$router.replace({ query: this.query });
        const { data } = await this.$store.dispatch(
          "anuncios/list",
          this.query
        );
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
