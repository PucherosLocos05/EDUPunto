<template>
  <div class="">
    <Breadcrumb title="Mi perfil" :items="items" />
    <div class="row">
      <div class="col-md-12">
        <div class="col-md-12">
          <div class="card mb-5 mb-xl-10">
            <div class="card-header border-0 cursor-pointer" role="button">
              <div class="card-title m-0">
                <h3 class="fw-bold m-0">Editar perfil</h3>
              </div>
            </div>
            <form @submit.prevent="updateProfile()">
              <div class="w-100">
                <alert-error v-if="errors" :error-msg="errors" />
              </div>
              <Card :header="false" :footer="true">
                <div class="row align-items-start justify-content-between">
                  <div class="col-6">
                    <div class="row">
                      <div class="col-6 mb-3">
                        <form-group
                          :validations="$v.form.materia"
                          class="form-group"
                        >
                          <div slot-scope="{ errors, invalid }">
                            <div>
                              <b-select
                                :options="materias"
                                v-model="form.materia"
                                required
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
                      <div class="col-6 mb-3">
                        <form-group
                          :validations="$v.form.type_class"
                          class="form-group"
                        >
                          <div slot-scope="{ errors, invalid }">
                            <div>
                              <b-select
                                :options="formas_clases"
                                v-model="form.type_class"
                                required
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
                        <div class="col-6 mb-3">
                          <form-group
                            :validations="$v.form.state"
                            class="form-group"
                          >
                            <div slot-scope="{ errors, invalid }">
                              <div>
                                <b-select
                                  :options="estados"
                                  v-model="form.state"
                                  required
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
                        <div class="col-6 mb-3" v-if="form.state !== null">
                          <form-group
                            :validations="$v.form.municipaly"
                            class="form-group"
                          >
                            <div slot-scope="{ errors, invalid }">
                              <div>
                                <b-select
                                  :options="municipios"
                                  v-model="form.municipaly"
                                  required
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
                      </template>
                      <div class="col-12 mb-3">
                        <form-group
                          :validations="$v.form.bio"
                          class="form-group"
                        >
                          <div slot-scope="{ errors, invalid }">
                            <div>
                              <b-textarea
                                placeholder="Acerca de ti"
                                v-model="form.bio"
                                required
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
                      <div class="col-12 mb-3">
                        <form-group
                          :validations="$v.form.class_about"
                          class="form-group"
                        >
                          <div slot-scope="{ errors, invalid }">
                            <div>
                              <b-textarea
                                placeholder="Acerca de tus clases"
                                v-model="form.class_about"
                                required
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
                    </div>
                  </div>
                  <div class="col-6">
                    <div class="col-12">
                      <h4 class="fw-bold">Horarios</h4>
                      <div class="col-12">
                        <Card
                          :header="false"
                          class="card border mb-2"
                          v-for="(schedule, key) in form.schedules"
                          :key="key"
                        >
                          <div class="card-text w-100">
                            <div
                              class="d-flex justify-content-between w-100 align-items-center"
                            >
                              <div class="item">
                                <h3 style="font-size: 1.1rem">
                                  {{ schedule.name }}
                                </h3>
                              </div>
                              <div class="item text-end">
                                <button
                                  type="button"
                                  class="btn btn-sm btn-icon btn-bg-light btn-active-color-primary w-30px h-30px"
                                  @click="addHour(key)"
                                >
                                  <span class="svg-icon svg-icon-2">
                                    <IconsPlus />
                                  </span>
                                </button>
                              </div>
                            </div>
                          </div>
                          <div class="separator separator-dashed my-2"></div>
                          <b-alert
                            show
                            variant="info"
                            v-if="schedule.hours.length < 1"
                          >
                            No tiene horario definido
                          </b-alert>

                          <template v-if="schedule.hours.length > 0">
                            <div
                              class="d-flex justify-content-between py-2 align-items-center gap-4"
                              v-for="(hour, k) in schedule.hours"
                              :key="k"
                            >
                              <div class="item">
                                <button
                                  type="button"
                                  class="btn btn-sm btn-icon btn-bg-light btn-active-color-danger w-30px h-30px"
                                  @click="removeHour(key, k)"
                                >
                                  <span class="svg-icon svg-icon-2">
                                    <IconsClose />
                                  </span>
                                </button>
                              </div>
                              <div class="item">
                                <label for="">Inicio</label>
                                <input
                                  type="time"
                                  v-model="hour.start"
                                  class="form-control"
                                  required
                                />
                              </div>
                              <div class="item">
                                <label for="">Fin</label>
                                <input
                                  type="time"
                                  v-model="hour.end"
                                  class="form-control"
                                  required
                                />
                              </div>
                              <div class="item">
                                <b-form-checkbox
                                  v-model="hour.is_online"
                                  :value="true"
                                  :unchecked-value="false"
                                  switch
                                >
                                  Estoy disponible
                                </b-form-checkbox>
                              </div>
                            </div>
                          </template>
                        </Card>
                      </div>
                    </div>
                  </div>
                </div>
                <template #footer>
                  <Button
                    type="submit"
                    :loading="loading"
                    :disabled="loading"
                    class="btn btn-primary"
                    >Guardar</Button
                  >
                </template>
              </Card>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style>
.custom-file-input:lang(en) ~ .custom-file-label::after {
  content: "Seleccionar";
}
.custom-file-input:lang(es) ~ .custom-file-label::after {
  content: "Seleccionar";
}
</style>

<script>
import {
  required,
  sameAs,
  minLength,
  between,
  maxLength,
  requiredIf,
} from "vuelidate/lib/validators";
import Swal from "sweetalert2";
import axios from "axios";

export default {
  name: "Configuración",
  layout: "profile",
  data() {
    return {
      loading: false,
      avatar: "",
      errors: "",
      form: {
        schedules: [],
        location: {},
        tel: "",
        skype: "",
        discord: "",
        bio: "",
        class_about: "",
      },
      items: [
        {
          text: "Inicio",
          link: "/home",
        },
        {
          text: "Tarjeta de Identificación",
          link: "",
        },
      ],
    };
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
      return estados[0][this.capitalize(this.form.state.toLowerCase())];
    },
  },
  validations: {
    form: {
      tel: {
        required: (value) => !!value,
        minLength: minLength(10),
        maxLength: maxLength(10),
      },
      materia: {
        required: (value) => !!value,
      },
      type_class: {
        required: (value) => !!value,
      },
      bio: {
        required: (value) => !!value,
        minLength: minLength(50),
        maxLength: maxLength(2500),
      },
      class_about: {
        required: (value) => !!value,
        minLength: minLength(50),
        maxLength: maxLength(2500),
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
  mounted() {
    this.getProfile();
  },
  methods: {
    capitalize(word) {
      return word
        .split(" ")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");
    },
    async getProfile() {
      try {
        const { data } = await this.$store.dispatch(
          "profile/get",
          this.$auth.user.id
        );
        this.form = data.profile;
      } catch (err) {
        console.log(err);
      }
    },
    async update() {
      this.errors = "";
      this.$v.$touch();
      if (this.$v.$error) {
        return;
      }
      this.loading = true;
      try {
        await this.$store.dispatch("user/update", this.form);
        this.loading = false;
        Swal.fire({
          icon: "success",
          title: "Completado",
        });
      } catch (error) {
        console.log(error);
        this.loading = false;
        this.errors = error;
      }
    },
    async updateProfile() {
      this.$v.$touch();
      if (this.$v.$error) {
        return;
      }
      this.errors = "";
      this.loading = true;
      try {
        const response = await this.$store.dispatch(
          "profile/update",
          this.form
        );
        this.loading = false;
        Swal.fire({
          icon: "success",
          title: "Horario actualizado",
        });
      } catch (error) {
        this.loading = false;
        this.errors = error;
        console.log(error);
      }
    },
    addHour(key) {
      this.form.schedules[key].hours.push({
        start: "",
        end: "",
        is_online: true,
      });
    },
    removeHour(key, k) {
      this.form.schedules[key].hours.splice(
        this.form.schedules[key].hours.indexOf(k),
        1
      );
    },
  },
};
</script>
