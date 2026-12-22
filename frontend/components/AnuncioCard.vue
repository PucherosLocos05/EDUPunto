<template>
  <div class="card mb-6 mb-xl-9">
    <div class="card-body pt-9 pb-0">
      <div class="d-flex flex-wrap flex-sm-nowrap mb-6">
        <div
          class="d-flex flex-center flex-shrink-0 bg-light rounded w-100px h-100px w-lg-150px h-lg-150px me-7 mb-4"
        >
          <img class="mw-50px mw-lg-75px" :src="anuncio.picture" alt="image" />
        </div>
        <div class="flex-grow-1">
          <div
            class="d-flex justify-content-between align-items-start flex-wrap mb-2"
          >
            <div class="d-flex flex-column">
              <div class="d-flex align-items-center">
                <div class="d-flex align-items-center gpa-2">
                  <IconsFire
                    v-if="anuncio.en_racha"
                    class="text-primary"
                    style="width: 30px"
                  />
                  <a
                    href="#"
                    class="text-gray-800 text-hover-primary fs-2 fw-bold me-3"
                    >{{ anuncio.title }}</a
                  >
                </div>
                <b-form-rating
                  no-border
                  inline
                  disabled
                  v-model="rating"
                  color="#FFFF00"
                ></b-form-rating>
                <span v-if="!rating">0</span>
                <span v-else>
                  {{ rating.toFixed(2) }}
                </span>
              </div>
              <div class="w-100 mb-2">
                <StatusAsesor :userId="user.id" />
              </div>
              <div class="w-100 mb-2">
                <span class="text-gray-400 fw-bold me-2">
                  {{ $moment(anuncio.createdAt).format("DD/MM/YYYY") }}
                </span>
                <div class="w-100" v-if="profile.tel">
                  <span class="text-gray-400 fw-bold me-2">
                    <a :href="`tel:${profile.tel}`">{{ profile.tel }}</a>
                  </span>
                </div>
              </div>
              <div class="d-flex flex-wrap fw-semibold mb-4 fs-5 text-gray-400">
                {{ anuncio.about }}
              </div>
            </div>
            <div class="d-flex mb-4 aling-items-center">
              <slot name="toolbar">
                <div
                  class="d-flex justify-content-between gap-3 align-items-center"
                >
                  <button
                    href="#"
                    class="btn btn-sm btn-bg-light btn-active-color-primary me-3"
                    v-b-modal.modal-1
                  >
                    Horario
                  </button>
                  <ReportUser :userId="user.id" />
                </div>

                <b-modal
                  id="modal-1"
                  title="Horarios"
                  :hide-footer="true"
                  size="lg"
                >
                  <div class="row">
                    <template v-if="profile && profile.schedules">
                      <div
                        class="col-md-4"
                        v-for="(schedule, key) in profile.schedules"
                        :key="key"
                      >
                        <div class="card mb-3 border" :header="false">
                          <div class="card-text w-100 px-6 py-6">
                            <div
                              class="d-flex justify-content-between w-100 align-items-center"
                            >
                              <div class="item">
                                <h3 style="font-size: 1.1rem">
                                  {{ schedule.name }}
                                </h3>
                              </div>
                            </div>
                          </div>

                          <div class="px-6">
                            <div class="separator separator-dashed my-2"></div>
                            <b-alert
                              show
                              variant="info"
                              v-if="schedule.hours.length < 1"
                            >
                              No tiene horario definido
                            </b-alert>
                            <div
                              v-if="schedule.hours.length > 0"
                              class="d-flex justify-content-between py-2 align-items-center gap-4"
                              v-for="(hour, k) in schedule.hours"
                              :key="k"
                            >
                              <div
                                class="d-flex justify-content-between align-items-center"
                              >
                                <span
                                  class="fw-bold"
                                  :class="{ 'text-danger': !hour.is_online }"
                                >
                                  {{ hour.start }} - {{ hour.end }}
                                </span>
                                <span
                                  class="fw-bold ml-3 text-danger"
                                  v-if="!hour.is_online"
                                >
                                  - No disponible
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </template>
                  </div>
                </b-modal>
              </slot>
            </div>
          </div>

          <div class="d-flex flex-wrap justify-content-start">
            <AnuncioStat label="Solicitudes" :title="citas.length" />
            <AnuncioStat
              v-if="anuncio && anuncio.materia"
              label="Materia"
              :title="anuncio.materia"
            />
            <AnuncioStat
              v-if="anuncio && anuncio.type_class"
              label="Forma de la clase"
              :title="anuncio.type_class"
            />
            <template v-if="anuncio && anuncio.type_class == 'Presencial'">
              <AnuncioStat
                v-if="anuncio && anuncio.state"
                label="Estado"
                :title="anuncio.state"
              />
              <AnuncioStat
                v-if="anuncio && anuncio.municipaly"
                label="Municipio"
                :title="anuncio.municipaly"
              />
            </template>

            <AnuncioStat
              v-if="anuncio && anuncio.tiempo_respuesta"
              label="Tiempo de respuesta"
              :title="anuncio.tiempo_respuesta"
            />

            <AnuncioStat
              v-if="anuncio && anuncio.precio"
              label="Precio/Hora"
              :title="
                anuncio.precio.toLocaleString('es-MX', {
                  style: 'currency',
                  currency: 'MXN',
                })
              "
            />
          </div>

          <div class="separator separator-dashed py-2 mb-2"></div>

          <div class="d-flex gap-8 flex-wrap justify-content-start">
            <div
              class="w-100 d-flex justify-content-between align-items-center"
            >
              <UserStat :user="user" />
              <div class="item">
                <b-button
                  v-if="hasPendingCita.length < 1 && user.id != $auth.user.id"
                  v-b-modal.modal-cita
                  >Solicitud de clase</b-button
                >
                <b-badge
                  class="mx-4"
                  v-if="hasPendingCita.length > 0"
                  variant="warning"
                  >Ya tienes una solicitud pendiente</b-badge
                >

                <b-modal
                  id="modal-cita"
                  ref="modal-cita"
                  title="Solicitud de clase"
                  :hide-footer="true"
                  size="lg"
                >
                  <form @submit.prevent="create()">
                    <div class="row">
                      <FormHorizontal label="Forma de tomar la clase">
                        <div class="col-12">
                          <b-form-checkbox
                            v-model="formCita.type_class"
                            name="check-button"
                            switch
                            value="Presencial"
                            unchecked-value="En linea"
                          >
                            En linea / Presencial
                          </b-form-checkbox>
                        </div>
                      </FormHorizontal>

                      <FormHorizontal label="Duración">
                        <div class="col-lg-12 fv-row fv-plugins-icon-container">
                          <form-group
                            :validations="$v.formCita.duration"
                            class="form-group"
                          >
                            <div slot-scope="{ errors, invalid }">
                              <div>
                                <b-form-select
                                  v-model="formCita.duration"
                                  :options="time_options"
                                ></b-form-select>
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
                      <FormHorizontal label="Fecha">
                        <div class="col-lg-12 fv-row fv-plugins-icon-container">
                          <form-group
                            :validations="$v.formCita.date_at"
                            class="form-group"
                          >
                            <div slot-scope="{ errors, invalid }">
                              <div>
                                <b-form-datepicker
                                  v-model="formCita.date_at"
                                  class="mb-2"
                                  :min="min"
                                ></b-form-datepicker>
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
                      <FormHorizontal label="Hora">
                        <div class="col-lg-12 fv-row fv-plugins-icon-container">
                          <form-group
                            :validations="$v.formCita.hour"
                            class="form-group"
                          >
                            <div slot-scope="{ errors, invalid }">
                              <div>
                                <b-input
                                  type="time"
                                  v-model="formCita.hour"
                                  class="border rounded p-2"
                                ></b-input>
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
                      <FormHorizontal label="Para quien es la clase">
                        <div class="col-lg-12 fv-row fv-plugins-icon-container">
                          <b-form-checkbox
                            v-model="formCita.is_for_me"
                            name="check-button"
                            switch
                          >
                            Es para alguien más / Para mi
                          </b-form-checkbox>
                          <form-group
                            :validations="$v.formCita.class_is_for"
                            class="form-group mt-3"
                          >
                            <div slot-scope="{ errors, invalid }">
                              <div v-if="!formCita.is_for_me">
                                <b-input
                                  v-model="formCita.class_is_for"
                                  placeholder="Ingresa el nombre"
                                  required
                                ></b-input>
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
                      <FormHorizontal label="Teléfono">
                        <div class="col-lg-12 fv-row fv-plugins-icon-container">
                          <form-group
                            :validations="$v.formCita.tel"
                            class="form-group"
                          >
                            <div slot-scope="{ errors, invalid }">
                              <div>
                                <b-input
                                  type="number"
                                  v-model="formCita.tel"
                                ></b-input>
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
                      <FormHorizontal label="ID de Discord" :required="false">
                        <div class="col-lg-12 fv-row fv-plugins-icon-container">
                          <div>
                            <b-input v-model="formCita.discord"></b-input>
                          </div>
                        </div>
                      </FormHorizontal>
                      <FormHorizontal
                        label="Usuario de Skype"
                        :required="false"
                      >
                        <div class="col-lg-12 fv-row fv-plugins-icon-container">
                          <div>
                            <b-input v-model="formCita.skype"></b-input>
                          </div>
                        </div>
                      </FormHorizontal>
                      <div class="w-100 mt-4 d-flex justify-content-end">
                        <Button
                          variant="danger"
                          class="ml-2 mr-2"
                          @click.native="hiddeModal()"
                        >
                          Descartar solicitud
                        </Button>
                        <Button
                          variant="primary"
                          size="sm"
                          type="submit"
                          :disabled="loading"
                          :loading="loading"
                        >
                          Enviar de solicitud
                        </Button>
                      </div>
                    </div>
                  </form>
                </b-modal>

                <a
                  target="_blank"
                  :href="`https://discordapp.com/users/${profile.discord}`"
                  class="btn btn-primary"
                  v-if="profile.discord"
                  size="sm"
                  >Discord</a
                >
                <a
                  :href="`skype:${profile.skype}?chat`"
                  class="btn btn-primary"
                  v-if="profile.skype"
                  size="sm"
                  >Skype</a
                >
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { required, requiredIf, min } from "vuelidate/lib/validators";
import moment from "moment-timezone";

export default {
  validations: {
    formCita: {
      duration: { required: (value) => !!value },
      date_at: { required: (value) => !!value },
      class_is_for: {
        requiredIf: requiredIf(function () {
          return !this.formCita.is_for_me;
        }),
      },
      tel: { required: (value) => !!value },
      hour: {
        required: (value) => !!value,
        //afterOneHourAgo(value) {
        //  const currentTime = moment();
        //  const targetTime = moment(value, "HH:mm");
        //  console.log({ x: currentTime.hour(), y: targetTime.hour() });
        //  return (
        //    targetTime.hour() > currentTime.hour() || {
        //      $params: {
        //        message: "Please enter a valid email address",
        //      },
        //    }
        //  );
        //},
      },
    },
  },
  data() {
    return {
      loading: false,
      min: moment().format("YYYY-MM-DD"),
      time_options: [
        { value: null, text: "Selecciona una opción" },
        { value: "15 Minutos", text: "15 Minutos" },
        { value: "30 Minutos", text: "30 Minutos" },
        { value: "1 Hora", text: "1 Hora" },
      ],
      formCita: {
        is_for_me: true,
        to: {
          userId: this.user.id,
          name: this.user.name,
          lastname: this.user.lastname,
          notification: {
            title: `Cita de: ${this.$auth.user.name} y ${this.user.name}`,
            reminder: "5",
          },
        },
        from: {
          userId: this.$auth.user.id,
          name: this.$auth.user.name,
          lastname: this.$auth.user.lastname,
          role: this.$auth.user.role,
          notification: {
            title: `Cita de: ${this.$auth.user.name} y ${this.user.name}`,
            reminder: "5",
          },
        },
        anuncioId: this.anuncio.id,
        duration: null,
        date_at: "",
        hour: "",
        class_is_for: "",
        type_class: "En linea",
        skype: "",
        discord: "",
        tel: "",
      },
    };
  },
  props: {
    rating: {
      default: 0,
    },
    citas: {
      default: 0,
    },
    hasPendingCita: {
      type: Array,
      default: () => [],
    },
    user: {
      type: Object,
      default: () => ({}),
    },
    img: {
      type: String,
      default: "Title",
    },
    profile: {
      type: Object,
      default: () => ({}),
    },
    anuncio: {
      type: Object,
      default: () => ({}),
    },
  },
  methods: {
    hiddeModal() {
      this.$refs["modal-cita"].hide();
    },
    async create() {
      this.$v.$touch();
      console.log(this.$v.$error);
      if (this.$v.$error) {
        return;
      }
      this.loading = true;
      this.formCita.date_at = moment
        .tz(this.formCita.date_at, "America/Mexico_City")
        .toDate();
      try {
        if (this.formCita.is_for_me) {
          this.formCita.class_is_for = "Para mi";
        }
        await this.$store.dispatch("cita/create", this.formCita);
        this.$router.push("/home");
      } catch (error) {
        this.loading = false;
        this.errors = error;
        console.log(error);
      }
    },
  },
};
</script>
