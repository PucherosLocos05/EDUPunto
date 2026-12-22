<template>
  <div class="w-100">
    <div class="container mt-3">
      <div class="w-100">
        <Breadcrumb title="Inicio" :items="items" />
      </div>
      <div class="py-4">
        <b-skeleton-wrapper :loading="loading">
          <template #loading>
            <b-card>
              <b-skeleton width="85%"></b-skeleton>
              <b-skeleton width="55%"></b-skeleton>
              <b-skeleton width="70%"></b-skeleton>
            </b-card>
          </template>
          <form @submit.prevent="update()">
            <div class="w-100">
              <alert-error v-if="errors" :error-msg="errors" />
            </div>
            <div class="row" v-if="showPreview">
              <div class="col-12 mb-4">
                <h1 class="text-dark mb-7 text-center">
                  Asi luce la vista previa de tu anuncio ¿Te gusta?
                </h1>
                <div class="separator separator-dashed mb-9"></div>
              </div>

              <div class="row">
                <div class="col-md-3">
                  <AnuncioSimple
                    :anuncio="{
                      ...form,
                    }"
                  />
                </div>
                <div class="col-12 col-md-9" v-if="showPreviewDetail">
                  <AnuncioCard
                    :user="{
                      name: $auth.user.name,
                      avatar: $auth.user.avatar,
                      rating: 4,
                      tel: '1234567890',
                    }"
                    :anuncio="form"
                    :isPreview="true"
                  >
                    <template #toolbar>
                      <div class="d-flex gap-4">
                        <Button
                          @click.native="showPreviewDetail = false"
                          size="sm"
                          variant="secondary"
                          type="button"
                        >
                          Quitar Vista detallada
                        </Button>
                        <Button
                          variant="secondary"
                          type="button"
                          @click.native="showPreview = false"
                          size="sm"
                        >
                          Editar anuncio
                        </Button>
                        <Button
                          variant="primary"
                          size="sm"
                          type="submit"
                          :loading="loading"
                          :disabled="loading"
                        >
                          Publicar anuncio
                        </Button>
                      </div>
                    </template>
                  </AnuncioCard>
                </div>
                <div class="col-md-4" v-if="!showPreviewDetail">
                  <div class="card">
                    <div class="card-body d-flex flex-column gap-4">
                      <Button
                        @click.native="showPreviewDetail = true"
                        size="sm"
                        variant="secondary"
                        type="button"
                      >
                        Vista detallada
                      </Button>
                      <Button
                        variant="secondary"
                        type="button"
                        @click.native="showPreview = false"
                        size="sm"
                      >
                        Editar anuncio
                      </Button>
                      <Button
                        variant="primary"
                        size="sm"
                        type="submit"
                        :loading="loading"
                        :disabled="loading"
                      >
                        Publicar anuncio
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="row" v-if="!showPreview">
              <div class="col-12">
                <Card :header="false" :footer="true">
                  <div class="col-12">
                    <h1 class="text-dark mb-3">Editar un anuncio</h1>
                    <p class="text-muted">
                      Completa los campos para crear tu nuevo anuncio
                    </p>
                  </div>
                  <div class="separator separator-dashed mb-9"></div>

                  <div class="row">
                    <div class="col-12 col-md-5">
                      <div class="row">
                        <div
                          class="d-flex gap-3 justify-content-start align-items-center mb-6"
                        >
                          <div class="symbol symbol-30px symbol-md-40px">
                            <img :src="form.picture" alt="image" />
                          </div>
                          <b-form-file
                            placeholder="Selecciona una foto para tu anuncio"
                            @change="onSelectedFile"
                            required
                            accept="image/png, image/jpg"
                          ></b-form-file>
                        </div>

                        <div class="col-12 col-md-12 mb-3">
                          <form-group
                            :validations="$v.form.title"
                            class="form-group"
                          >
                            <div slot-scope="{ errors, invalid }">
                              <div>
                                <b-input
                                  v-model="form.title"
                                  placeholder="Titulo del anuncio"
                                  :is_invalid="$v.form.title.$error"
                                />
                              </div>
                              <small
                                class="form-text text-danger"
                                v-for="error in errors"
                                >{{ error }}</small
                              >
                            </div>
                          </form-group>
                        </div>
                        <div class="col-12 col-md-12 mb-3">
                          <form-group
                            :validations="$v.form.type_class"
                            class="form-group"
                          >
                            <div slot-scope="{ errors, invalid }">
                              <div>
                                <b-select
                                  :options="types_clases"
                                  v-model="form.type_class"
                                  :is_invalid="$v.form.type_class.$error"
                                ></b-select>
                              </div>
                              <small
                                class="form-text text-danger"
                                v-for="error in errors"
                                >{{ error }}</small
                              >
                            </div>
                          </form-group>
                        </div>
                        <div class="col-12 col-md-12 mb-3">
                          <form-group
                            :validations="$v.form.materia"
                            class="form-group"
                          >
                            <div slot-scope="{ errors, invalid }">
                              <div>
                                <b-select
                                  :options="materias"
                                  v-model="form.materia"
                                  :is_invalid="$v.form.materia.$error"
                                ></b-select>
                              </div>
                              <small
                                class="form-text text-danger"
                                v-for="error in errors"
                                >{{ error }}</small
                              >
                            </div>
                          </form-group>
                        </div>
                        <template v-if="form.type_class == 'Presencial'">
                          <div class="col-8 col-md-12 mb-3">
                            <div class="w-100 mb-2">
                              <form-group
                                :validations="$v.form.state"
                                class="form-group"
                              >
                                <div slot-scope="{ errors, invalid }">
                                  <div>
                                    <b-select
                                      :options="estados"
                                      v-model="form.state"
                                    ></b-select>
                                  </div>
                                  <small
                                    class="form-text text-danger"
                                    v-for="error in errors"
                                    >{{ error }}</small
                                  >
                                </div>
                              </form-group>
                            </div>
                          </div>
                          <div
                            class="col-12 col-md-12 mb-3"
                            v-if="
                              form.estado !== '' &&
                              municipios &&
                              municipios.length > 0
                            "
                          >
                            <div class="w-100 mb-2">
                              <form-group
                                :validations="$v.form.municipaly"
                                class="form-group"
                              >
                                <div slot-scope="{ errors, invalid }">
                                  <div>
                                    <b-select
                                      :options="municipios"
                                      v-model="form.municipaly"
                                    ></b-select>
                                  </div>
                                  <small
                                    class="form-text text-danger"
                                    v-for="error in errors"
                                    >{{ error }}</small
                                  >
                                </div>
                              </form-group>
                            </div>
                          </div>
                        </template>
                        <div class="col-12 col-md-12 mb-3">
                          <label for="range-1">Precio</label>
                          <b-form-input
                            v-model="form.precio"
                            type="range"
                            min="100"
                            max="500"
                          ></b-form-input>
                          ${{ form.precio }}
                        </div>
                      </div>
                    </div>
                    <div class="col-12 col-md-7">
                      <div class="row">
                        <div class="col-12 col-md-12 mb-4">
                          <form-group
                            :validations="$v.form.about"
                            class="form-group"
                          >
                            <div slot-scope="{ errors, invalid }">
                              <div>
                                <b-textarea
                                  placeholder="Acerca de la clase"
                                  rows="6"
                                  v-model="form.about"
                                ></b-textarea>
                              </div>
                              <small
                                class="form-text text-danger"
                                v-for="error in errors"
                                >{{ error }}</small
                              >
                            </div>
                          </form-group>
                        </div>
                        <div class="col-12 col-md-6 mb-3">
                          <label class="fw-bold mb-3"
                            >Nivel de la materia</label
                          >

                          <form-group
                            :validations="$v.form.nivel"
                            class="form-group"
                          >
                            <div slot-scope="{ errors, invalid }">
                              <div
                                class="w-100"
                                v-for="(nivel, key) in niveles"
                              >
                                <b-form-checkbox
                                  v-model="form.nivel"
                                  :value="nivel"
                                >
                                  {{ nivel }}
                                </b-form-checkbox>
                              </div>
                              <small
                                class="form-text text-danger"
                                v-for="error in errors"
                                >{{ error }}</small
                              >
                            </div>
                          </form-group>
                        </div>
                        <div class="col-12 col-md-6 mb-3">
                          <label class="fw-bold mb-3"
                            >Tiempo de respuesta</label
                          >

                          <form-group
                            :validations="$v.form.nivel"
                            class="form-group"
                          >
                            <div slot-scope="{ errors, invalid }">
                              <div
                                class="w-100"
                                v-for="(tiempo, key) in tiempos_respuestas"
                              >
                                <b-form-checkbox
                                  v-model="form.tiempo_respuesta"
                                  :value="tiempo"
                                >
                                  {{ tiempo }}
                                </b-form-checkbox>
                              </div>
                              <small
                                class="form-text text-danger"
                                v-for="error in errors"
                                >{{ error }}</small
                              >
                            </div>
                          </form-group>
                        </div>
                      </div>
                    </div>
                  </div>

                  <template #footer>
                    <ButtonLink link="/ads" variant="danger"
                      >Descartar cambios</ButtonLink
                    >
                    <Button
                      type="button"
                      @click.native="nextPreview()"
                      variant="primary"
                    >
                      Ver anuncio
                    </Button>
                  </template>
                </Card>
              </div>
            </div>
          </form>
        </b-skeleton-wrapper>
      </div>
    </div>
  </div>
</template>

<script>
import {
  required,
  requiredIf,
  minLength,
  maxLength,
} from "vuelidate/lib/validators";
import axios from "axios";

export default {
  layout: "app",
  asyncData({ route, params }) {
    const id = params.id;

    return { id };
  },
  data() {
    return {
      items: [
        {
          text: "Inicio",
          link: "/home",
        },
        {
          text: "Mis anuncios",
          link: "/ads",
        },
        {
          text: "Editar anuncio",
          link: "",
        },
      ],
      anuncio: null,
      showPreview: false,
      showPreviewDetail: false,
      loading: false,
      errors: "",
      form: {
        title: "",
        about: "",
        tiempo_respuesta: "",
        nivel: "",
        precio: 100,
        state: null,
        municipaly: null,
        materia: null,
        type_class: null,
      },
    };
  },
  validations: {
    form: {
      title: {
        required: (value) => !!value,
        minLength: minLength(8),
        maxLength: maxLength(14),
      },
      picture: "",
      about: {
        required: (value) => !!value,
        minLength: minLength(20),
        maxLength: maxLength(80),
      },
      materia: { required: (value) => !!value },
      tiempo_respuesta: { required: (value) => !!value },
      nivel: {
        required: (value) => !!value,
      },
      type_class: {
        required: (value) => !!value,
      },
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
    estados() {
      return this.$store.state.states.estados;
    },
    municipios() {
      const estados = this.$store.state.states.municipalities;
      if (!this.form.state) {
        return [{ text: "Seleccione un estado", value: null }];
      }
      return estados[0][this.capitalize(this.form.state.toLowerCase())];
    },
    materias() {
      return this.$store.state.anuncios.materias;
    },
    types_clases() {
      return this.$store.state.anuncios.types_clases;
    },
    niveles() {
      return this.$store.state.anuncios.niveles;
    },
    tiempos_respuestas() {
      return this.$store.state.anuncios.tiempos_respuesta;
    },
  },
  mounted() {
    this.load();
  },
  methods: {
    onSelectedFile(event) {
      const maxFileSize = 5 * 1024 * 1024; // 5MB in bytes
      const file = event.target.files[0];

      if (file.size > maxFileSize) {
        Swal.fire({
          icon: "warning",
          title: "La imagen seleccionada debe ser menor a 5MB",
        });
        event.target.value = ""; // Clear the selected file
        return;
      }

      this.picture = file;
      this.uploadFile();
    },
    uploadFile() {
      this.loading = true;
      const formData = new FormData();
      formData.append("file", this.picture);

      axios
        .post(`${process.env.API_URL}/v1/anuncios/upload-file`, formData)
        .then((response) => {
          const { Location } = response.data;
          this.form.picture = Location;
          this.loading = false;
        })
        .catch((error) => {
          console.error(error);
          this.loading = false;
        });
    },
    capitalize(word) {
      return word
        .split(" ")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");
    },
    async load() {
      this.loading = true;
      try {
        const { data } = await this.$store.dispatch("anuncios/get", this.id);
        this.loading = false;
        this.form = data.anuncio;
      } catch (error) {
        this.loading = false;
        console.log(error);
      }
    },
    nextPreview() {
      this.$v.$touch();
      if (this.$v.$error) {
        this.showPreviewDetail = false;
        this.showPreview = false;
        return;
      }
      this.showPreview = true;
    },
    async update() {
      this.$v.$touch();
      if (this.$v.$error) {
        this.showPreviewDetail = false;
        this.showPreview = false;
        return;
      }
      this.loading = true;
      try {
        await this.$store.dispatch("anuncios/update", this.form);
        this.$router.push("/ads");
      } catch (error) {
        this.loading = false;
        this.showPreviewDetail = false;
        this.showPreview = false;
        this.errors = error;
        console.log(error);
      }
    },
  },
};
</script>
