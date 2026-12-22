<template>
  <div class="">
    <Breadcrumb title="Mi perfil" :items="items" />
    <div class="row">
      <div class="col-md-7">
        <div class="col-md-12">
          <div class="card mb-5 mb-xl-10">
            <div class="card-header border-0 cursor-pointer" role="button">
              <div class="card-title m-0">
                <h3 class="fw-bold m-0">Foto de perfil</h3>
              </div>
            </div>
            <form @submit.prevent="uploadFile()">
              <div
                id="kt_account_settings_profile_details"
                class="collapse show"
              >
                <div class="card-body border-top p-9">
                  <div
                    class="d-flex gap-3 justify-content-start align-items-center"
                  >
                    <div class="symbol symbol-30px symbol-md-40px">
                      <img :src="form.avatar" alt="image" />
                    </div>
                    <b-form-file
                      placeholder="Selecciona una imagen de perfil"
                      @change="onSelectedAvatarFile"
                      required
                      accept="image/png, image/jpg"
                    ></b-form-file>
                  </div>
                </div>
                <div class="card-footer d-flex justify-content-end py-6 px-9">
                  <Button type="submit" :loading="loading">
                    Guardar Cambios
                  </Button>
                </div>
              </div>
            </form>
          </div>
        </div>
        <div class="col-md-12">
          <div class="card mb-5 mb-xl-10">
            <div class="card-header border-0 cursor-pointer" role="button">
              <div class="card-title m-0">
                <h3 class="fw-bold m-0">Cuenta</h3>
              </div>
            </div>
            <div id="kt_account_settings_profile_details" class="collapse show">
              <form
                class="form fv-plugins-bootstrap5 fv-plugins-framework"
                @submit.prevent="update()"
              >
                <div class="card-body border-top p-9">
                  <div class="w-100">
                    <FormHorizontal label="Status">
                      <div class="col-lg-12 fv-row fv-plugins-icon-container">
                        <StatusAsesor class="mt-3" />
                      </div>
                    </FormHorizontal>
                  </div>
                  <FormHorizontal label="Nombre">
                    <div class="col-lg-12 fv-row fv-plugins-icon-container">
                      <form-group
                        :validations="$v.form.name"
                        class="form-group"
                      >
                        <div slot-scope="{ errors, invalid }">
                          <div>
                            <b-input type="text" v-model="form.name" required />
                          </div>
                          <small
                            class="form-text text-danger"
                            v-for="error in errors"
                            >{{ error }}</small
                          >
                        </div>
                      </form-group>
                    </div>
                  </FormHorizontal>

                  <FormHorizontal label="Apellidos">
                    <div class="col-lg-12 fv-row fv-plugins-icon-container">
                      <form-group
                        :validations="$v.form.lastname"
                        class="form-group"
                      >
                        <div slot-scope="{ errors, invalid }">
                          <div>
                            <b-input
                              type="text"
                              v-model="form.lastname"
                              required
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
                  </FormHorizontal>
                  <FormHorizontal label="Nombre de usuario">
                    <div class="col-lg-12 fv-row fv-plugins-icon-container">
                      <form-group
                        :validations="$v.form.username"
                        class="form-group"
                      >
                        <div slot-scope="{ errors, invalid }">
                          <div>
                            <b-input
                              type="text"
                              v-model="form.username"
                              required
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
                  </FormHorizontal>
                  <FormHorizontal label="Email">
                    <div class="col-lg-12 fv-row fv-plugins-icon-container">
                      <form-group
                        :validations="$v.form.email"
                        class="form-group"
                      >
                        <div slot-scope="{ errors, invalid }">
                          <div>
                            <b-input
                              type="text"
                              v-model="form.email"
                              required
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
                  </FormHorizontal>
                  <FormHorizontal label="Fecha de inscripción">
                    <div class="col-lg-12 fv-row fv-plugins-icon-container">
                      <div>
                        <b-input
                          type="text"
                          :disabled="true"
                          v-model="$moment(form.createdAt).format('YYYY-MM-DD')"
                          required
                        />
                      </div>
                    </div>
                  </FormHorizontal>
                  <FormHorizontal label="Genero" :required="false">
                    <div class="col-lg-12 fv-row fv-plugins-icon-container">
                      <div>
                        <b-select v-model="form.genre" :options="genres">
                        </b-select>
                      </div>
                    </div>
                  </FormHorizontal>
                </div>

                <div class="card-footer d-flex justify-content-end py-6 px-9">
                  <ButtonLink link="/home"> Cancelar </ButtonLink>
                  <Button type="submit" :loading="loading">
                    Guardar Cambios
                  </Button>
                </div>
              </form>
            </div>
          </div>

          <div class="card mb-5 mb-xl-10">
            <div class="card-header border-0 cursor-pointer" role="button">
              <div class="card-title m-0">
                <h3 class="fw-bold m-0">Mi perfil</h3>
              </div>
            </div>
            <div id="kt_account_settings_profile_details" class="collapse show">
              <form
                class="form fv-plugins-bootstrap5 fv-plugins-framework"
                @submit.prevent="updateProfile()"
              >
                <div class="card-body border-top p-9">
                  <FormHorizontal :required="false" label="Teléfono">
                    <div class="col-lg-12 fv-row fv-plugins-icon-container">
                      <form-group
                        :validations="$v.form_profile.tel"
                        class="form-group"
                      >
                        <div slot-scope="{ errors, invalid }">
                          <div>
                            <b-input
                              placeholder="Numero de teléfono"
                              v-model="form_profile.tel"
                              type="number"
                              :is_invalid="$v.form_profile.tel.$error"
                              required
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
                  </FormHorizontal>

                  <FormHorizontal :required="false" label="Usuario de Skype">
                    <div class="col-lg-12 fv-row fv-plugins-icon-container">
                      <div>
                        <b-input type="text" v-model="form_profile.skype" />
                      </div>
                    </div>
                  </FormHorizontal>
                  <FormHorizontal :required="false" label="ID de Discord">
                    <form-group
                      :validations="$v.form_profile.discord"
                      class="form-group"
                    >
                      <div slot-scope="{ errors, invalid }">
                        <div>
                          <b-input type="text" v-model="form_profile.discord" />
                        </div>
                        <small
                          class="form-text text-danger"
                          v-for="error in errors"
                          >{{ error }}</small
                        >
                      </div>
                    </form-group>
                  </FormHorizontal>
                  <FormHorizontal :required="false" label="Acerca de Mi">
                    <form-group
                      :validations="$v.form_profile.bio"
                      class="form-group"
                    >
                      <div slot-scope="{ errors, invalid }">
                        <div>
                          <b-textarea type="text" v-model="form_profile.bio" />
                        </div>
                        <small
                          class="form-text text-danger"
                          v-for="error in errors"
                          >{{ error }}</small
                        >
                      </div>
                    </form-group>
                  </FormHorizontal>
                  <FormHorizontal
                    :required="false"
                    label="Acerca de Mis clases"
                  >
                    <form-group
                      :validations="$v.form_profile.class_about"
                      class="form-group"
                    >
                      <div slot-scope="{ errors, invalid }">
                        <div>
                          <b-textarea
                            type="text"
                            v-model="form_profile.class_about"
                            required
                          />
                        </div>
                        <small
                          class="form-text text-danger"
                          v-for="error in errors"
                          >{{ error }}</small
                        >
                      </div>
                    </form-group>
                  </FormHorizontal>
                </div>

                <div class="card-footer d-flex justify-content-end py-6 px-9">
                  <ButtonLink link="/home"> Cancelar </ButtonLink>
                  <Button type="submit" :loading="loading">
                    Guardar Cambios
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div class="col-md-5">
        <div class="card mb-5 mb-xl-10">
          <div class="card-header border-0 cursor-pointer" role="button">
            <div class="card-title m-0">
              <h3 class="fw-bold m-0">Contraseña</h3>
            </div>
          </div>
          <div id="kt_account_settings_profile_details" class="collapse show">
            <form
              class="form fv-plugins-bootstrap5 fv-plugins-framework"
              @submit.prevent="updatePassword()"
            >
              <div class="card-body border-top p-9">
                <div class="w-100 p-3">
                  <alert-error v-if="errors" :error-msg="errors" />
                </div>
                <FormHorizontal label="Actual contraseña">
                  <div class="col-lg-12 fv-row fv-plugins-icon-container">
                    <form-group
                      :validations="$v.formPassword.current_password"
                      class="form-group"
                    >
                      <div slot-scope="{ errors, invalid }">
                        <div>
                          <b-input
                            type="password"
                            v-model="formPassword.current_password"
                            required
                          />
                        </div>
                        <small
                          class="form-password text-danger"
                          v-for="error in errors"
                          >{{ error }}</small
                        >
                      </div>
                    </form-group>
                  </div>
                </FormHorizontal>
                <FormHorizontal label="Nueva contraseña">
                  <div class="col-lg-12 fv-row fv-plugins-icon-container">
                    <form-group
                      :validations="$v.formPassword.new_password"
                      class="form-group"
                    >
                      <div slot-scope="{ errors, invalid }">
                        <div>
                          <b-input
                            type="password"
                            v-model="formPassword.new_password"
                            required
                          />
                        </div>
                        <small
                          class="form-password text-danger"
                          v-for="error in errors"
                          >{{ error }}</small
                        >
                      </div>
                    </form-group>
                  </div>
                </FormHorizontal>
                <FormHorizontal label="Confirmar nueva contraseña">
                  <div class="col-lg-12 fv-row fv-plugins-icon-container">
                    <form-group
                      :validations="$v.formPassword.confirm_new_password"
                      class="form-group"
                    >
                      <div slot-scope="{ errors, invalid }">
                        <div>
                          <b-input
                            type="password"
                            v-model="formPassword.confirm_new_password"
                            required
                          />
                        </div>
                        <small
                          class="form-password text-danger"
                          v-for="error in errors"
                          >{{ error }}</small
                        >
                      </div>
                    </form-group>
                  </div>
                </FormHorizontal>
              </div>

              <div class="card-footer d-flex justify-content-end py-6 px-9">
                <ButtonLink link="/home"> Cancelar </ButtonLink>
                <Button type="submit" :loading="loading">
                  Guardar Cambios
                </Button>
              </div>
            </form>
          </div>
        </div>

        <div class="card mb-5 mb-xl-10">
          <div class="card-header border-0 cursor-pointer" role="button">
            <div class="card-title m-0">
              <h3 class="fw-bold m-0">Mis certificaciones</h3>
            </div>
          </div>
          <div id="kt_account_settings_profile_details" class="collapse show">
            <form
              class="form fv-plugins-bootstrap5 fv-plugins-framework"
              @submit.prevent="updateCertifications()"
            >
              <div class="card-body border-top p-9">
                <div class="w-100 p-3">
                  <alert-error v-if="errors" :error-msg="errors" />
                </div>
                <div
                  class="d-flex gap-3 justify-content-start align-items-center"
                  v-if="form_profile.certifications.length < 3"
                >
                  <b-form-file
                    placeholder="Seleccionar documento"
                    @change="onSelectedDocumentFile"
                    accept="application/pdf"
                  ></b-form-file>
                </div>

                <alert-warning
                  v-if="form_profile.certifications.length >= 3"
                  error="Solo puedes subir 3 certificaiones, elimina alguna para continuar"
                />

                <alert-warning
                  class="mt-4"
                  v-if="
                    Object.keys(form_profile.certifications).length === 0 ||
                    form_profile.certifications.length < 1
                  "
                  error="No tienes certificaciones para mostrar."
                />

                <div class="row">
                  <div
                    class="col-md-4"
                    v-for="(file, key) in form_profile.certifications"
                    :key="key"
                  >
                    <div class="card">
                      <div class="card-body">
                        <button
                          type="button"
                          class="btn btn-sm btn-icon btn-bg-light btn-active-color-danger w-30px h-30px"
                          @click="removeCertificationFile(file)"
                        >
                          <span class="svg-icon svg-icon-2">
                            <IconsClose />
                          </span>
                        </button>
                        <a :href="file" target="_blank">
                          <IconsDocument />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="card-footer d-flex justify-content-end py-6 px-9">
                <ButtonLink link="/home"> Cancelar </ButtonLink>
                <Button type="submit" :loading="loading">
                  Guardar Cambios
                </Button>
              </div>
            </form>
          </div>
        </div>

        <div class="card mb-5 mb-xl-10 border border-danger">
          <div class="card-header border-0 cursor-pointer" role="button">
            <div class="card-title m-0">
              <h3 class="fw-bold m-0">Eliminar cuenta</h3>
            </div>
          </div>
          <div id="kt_account_settings_profile_details" class="collapse show">
            <div class="p-6 text-center">
              <b-button variant="danger" @click="deleteUser()"
                >Eliminar cuenta de forma permanente</b-button
              >
            </div>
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
  maxLength,
  minLength,
  between,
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
      certificationFile: "",
      mapaModal: false,
      genres: [
        { value: null, text: "Selecciona un opción" },
        { value: "Mujer", text: "Mujer" },
        { value: "Hombre", text: "Hombre" },
      ],
      form: {
        name: "",
        lastname: "",
        username: "",
        email: "",
        genre: "",
        address: "",
        createAt: "",
        lat: "",
        lng: "",
        address: "",
      },
      form_profile: {
        schedules: [],
        certifications: [],
        location: {},
        tel: "",
        skype: "",
        discord: "",
        bio: "",
        class_about: "",
      },
      formPassword: {
        current_password: "",
        new_password: "",
        confirm_new_password: "",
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
  validations: {
    formPassword: {
      current_password: {
        required: (value) => !!value,
      },
      new_password: { required: (value) => !!value, minLength: minLength(6) },
      confirm_new_password: {
        required: (value) => !!value,
        sameAsPassword: sameAs("new_password"),
      },
    },
    form_profile: {
      tel: {
        required: (value) => !!value,
        minLength: minLength(10),
        maxLength: maxLength(10),
      },
      discord: {
        minLength: minLength(6),
        maxLength: maxLength(6),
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
    },
    form: {
      name: { required: (value) => !!value, minLength: minLength(6) },
      lastname: { required: (value) => !!value, minLength: minLength(6) },
      username: {
        required: (value) => !!value,
        minLength: minLength(6),
      },
      email: {
        required: (value) => !!value,
        email: (value) =>
          /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value),
      },
    },
  },
  mounted() {
    const user = { userId: this.$auth.user.id, ...this.$auth.user };
    this.getProfile();
    this.form = user;
  },
  methods: {
    removeCertificationFile(file) {
      Swal.fire({
        title: "¿Estas seguro que deseas eliminar?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Si, eliminar",
      }).then(async (result) => {
        if (result.isConfirmed) {
          this.form_profile.certifications.splice(
            this.form_profile.certifications.indexOf(file, 1)
          );
        }
      });
    },
    async getProfile() {
      try {
        const { data } = await this.$store.dispatch(
          "profile/get",
          this.$auth.user.id
        );
        this.form_profile = data.profile;
      } catch (err) {
        console.log(err);
      }
    },
    onSelectedDocumentFile(event) {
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

      this.certificationFile = file;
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
    updateCertifications() {
      if (!this.certificationFile) {
        return this.updateProfile();
        return;
      }
      this.loading = true;
      const formData = new FormData();
      formData.append("file", this.certificationFile);
      formData.append("userId", this.$auth.user.id);

      axios
        .post(
          `${process.env.API_URL}/v1/users/profile/upload-certification`,
          formData
        )
        .then((response) => {
          const { Location } = response.data;
          this.form_profile.certifications.push(Location);
          this.certificationFile = "";
          this.updateProfile();
        })
        .catch((error) => {
          console.error(error);
          this.loading = false;
        });
    },
    uploadFile() {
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
          location.reload();
        })
        .catch((error) => {
          console.error(error);
          this.loading = false;
        });
    },
    async updatePassword() {
      this.errors = "";
      this.$v.$touch();
      if (this.$v.$error) {
        return;
      }
      this.loading = true;
      try {
        this.formPassword.userId = this.$auth.user.id;
        await this.$store.dispatch("user/updatePassword", this.formPassword);
        this.loading = false;
        this.formPassword.current_password = "";
        this.formPassword.new_password = "";
        this.formPassword.confirm_new_password = "";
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
    async update() {
      this.errors = "";
      this.$v.form.$touch();
      if (this.$v.form.$error) {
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
      this.$v.form_profile.$touch();
      if (this.$v.form_profile.$error) {
        return;
      }

      this.errors = "";
      this.loading = true;
      try {
        const response = await this.$store.dispatch(
          "profile/update",
          this.form_profile
        );
        this.loading = false;
        this.update();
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
    async deleteUser() {
      Swal.fire({
        title: "¿Estas seguro que deseas eliminar tu cuenta?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Si, eliminar",
      }).then(async (result) => {
        if (result.isConfirmed) {
          await this.$store.dispatch("user/delete", this.$auth.user.id);
          this.$auth.logout();
          this.$router.push("/login");
        }
      });
    },
    updateLocation(data) {
      const location = this.$refs.locationPicker._data;
      this.form.lat = location.lat;
      this.form.lng = location.lng;
      this.form.address = location.address;
      this.mapaModal = false;
    },
    addHour(key) {
      this.form_profile.schedules[key].hours.push({
        start: "",
        end: "",
        is_online: true,
      });
    },
    removeHour(key, k) {
      this.form_profile.schedules[key].hours.splice(
        this.form_profile.schedules[key].hours.indexOf(k),
        1
      );
    },
  },
};
</script>
