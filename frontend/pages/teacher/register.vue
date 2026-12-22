<template>
  <div class="container">
    <Breadcrumb title="Inicio" :items="items" />
    <div class="row">
      <div class="col-12">
        <form @submit.prevent="register()">
          <div class="w-100">
            <alert-error v-if="errors" :error-msg="errors" />
          </div>
          <Card :header="false" :footer="true">
            <div class="w-100">
              <h3 class="fw-bold m-0">
                Aqui comienza tu historia como profesor en EduPunto
              </h3>
              <p class="fw-bold text-muted">
                Completa los datos para convertirte en profesor y comenzar a dar
                clases
              </p>
            </div>
            <div class="separator separator-dashed my-6"></div>
            <div class="row align-items-start justify-content-between">
              <div class="col-6">
                <div class="row">
                  <div class="col-12">
                    <div
                      class="d-flex gap-3 justify-content-start align-items-center w-100 mb-2"
                    >
                      <b-form-file
                        placeholder="Selecciona una imagen de perfil"
                        @change="onSelectedAvatarFile"
                        required
                        accept="image/png, image/jpg"
                      ></b-form-file>
                    </div>
                  </div>
                  <div class="col-12 mb-6">
                    <!-- <GMapAutocomplete /> -->
                  </div>
                  <div class="col-6 mb-3">
                    <form-group :validations="$v.form.tel" class="form-group">
                      <div slot-scope="{ errors, invalid }">
                        <div>
                          <Input
                            placeholder="Numero de teléfono"
                            v-model="form.tel"
                            type="number"
                            :is_invalid="$v.form.tel.$error"
                            required
                          ></Input>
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
                      :validations="$v.form.materia"
                      class="form-group"
                    >
                      <div slot-scope="{ errors, invalid }">
                        <div>
                          <Select
                            :options="materias"
                            v-model="form.materia"
                            required
                          ></Select>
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
                          <Select
                            :options="formas_clases"
                            v-model="form.type_class"
                            required
                          ></Select>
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
                            <Select
                              :options="estados"
                              v-model="form.state"
                              required
                            ></Select>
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
                            <Select
                              :options="municipios"
                              v-model="form.municipaly"
                              required
                            ></Select>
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
                    <form-group :validations="$v.form.bio" class="form-group">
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
                >Convertirse en profesor</Button
              >
            </template>
          </Card>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import Swal from "sweetalert2";

import {
  required,
  sameAs,
  minLength,
  between,
  maxLength,
  requiredIf,
} from "vuelidate/lib/validators";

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
          text: "Crear clase",
          link: "",
        },
      ],
      loading: false,
      errors: "",
      avatar: "",
      form: {
        userId: "",
        materia: null,
        bio: "",
        class_about: "",
        type_class: null,
        state: null,
        municipaly: null,
        tel: "",
        schedules: [
          { name: "Lunes", hours: [] },
          { name: "Martes", hours: [] },
          { name: "Miercoles", hours: [] },
          { name: "Jueves", hours: [] },
          { name: "Viernes", hours: [] },
          { name: "Sabado", hours: [] },
          { name: "Domingo", hours: [] },
        ],
        location: {
          lat: "",
          lng: "",
          address: "",
        },
      },
    };
  },
  mounted() {
    if (this.$auth.user.role == "maestro") {
      this.$router.push("/home");
    }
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
      discord: {
        minLength: minLength(6),
        maxLength: maxLength(6),
      },
      municipaly: {
        requiredIf: requiredIf(function () {
          return this.form.type_class === "Presencial";
        }),
      },
    },
  },
  methods: {
    capitalize(word) {
      return word
        .split(" ")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");
    },
    async register() {
      this.$v.$touch();
      if (this.$v.$error) {
        return;
      }
      this.form.userId = this.$auth.user.id;
      const response = await this.$store.dispatch("profile/create", this.form);
      this.uploadFile();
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
    onSelectedAvatarFile(event) {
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

      this.avatar = file;
    },
    uploadFile() {
      if (!this.avatar) {
        this.$auth.user.role = "maestro";
        location.reload();
        return;
      }
      this.loading = true;
      const formData = new FormData();
      formData.append("file", this.avatar);
      formData.append("userId", this.$auth.user.id);
      axios
        .post(`${process.env.API_URL}/v1/users/profile/upload-file`, formData)
        .then((response) => {
          const { Location } = response.data;
          this.form.avatar = Location;
          this.loading = false;
          this.avatar = "";
          this.$auth.user.role = "maestro";
          location.reload();
        })
        .catch((error) => {
          console.error(error);
          this.loading = false;
        });
    },
  },
};
</script>
