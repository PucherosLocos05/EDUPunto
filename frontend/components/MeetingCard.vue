<template>
  <div class="card mb-3" style="cursor: pointer">
    <div class="card-body">
      <div class="d-flex justify-content-between align-items-center gap-5">
        <span class="fw-bold">Fecha de cita: {{ meeting.formattedDate }}</span>
        <span class="fw-bold">Hora: {{ meeting.hour }}</span>
        <span class="fw-bold">Duración: {{ meeting.duration }}</span>
      </div>
      <div class="w-100 py-2">
        <span class="fw-bold" v-if="meeting.from.userId == $auth.user.id"
          >Rol en la clase: Estudiante</span
        >
        <span class="fw-bold" v-if="meeting.to.userId == $auth.user.id"
          >Rol en la clase: Maestro</span
        >
        <div class="w-100 mt-3">
          <span class="fw-bold block">
            Para quien es la clase:
            <span v-if="meeting.class_is_for == 'Para mi'">
              {{ meeting.from.name }}
            </span>
            <span v-else>
              {{ meeting.class_is_for }}
            </span>
          </span>
        </div>
        <div class="w-100 mt-3">
          <span class="fw-bold"
            >Maestro: {{ meeting.to.name }} {{ meeting.to.lastname }}</span
          >
        </div>

        <template v-if="!isValidDate(meeting.date_at, meeting.hour)">
          <b-alert class="mt-4" show> La cita ya expiro. </b-alert>
        </template>

        <template v-if="isValidDate(meeting.date_at, meeting.hour)">
          <div class="w-100 mt-4" v-if="meeting.status == 1">
            <Button
              :loading="loading"
              variant="danger"
              @click.native="cancel()"
            >
              Cancelar cita
            </Button>
          </div>

          <alert-warning
            class="mt-3"
            error="La cita esta pendiente de confirmar"
            v-if="meeting.status == 1"
          />

          <alert-error
            class="mt-3"
            errorMsg="La cita fue cancelada"
            v-if="meeting.status == 0"
          />

          <form
            @submit.prevent="update()"
            class="mt-4"
            v-if="meeting && meeting.status == 2"
          >
            <FormHorizontal label="Titulo de la notificación">
              <div class="col-lg-12 fv-row fv-plugins-icon-container">
                <form-group
                  :validations="$v.form.from.notification.title"
                  class="form-group"
                >
                  <div slot-scope="{ errors, invalid }">
                    <div>
                      <b-input
                        type="text"
                        v-model="form.from.notification.title"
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
            <FormHorizontal label="Tiempo de la notificación">
              <div class="col-lg-12 fv-row fv-plugins-icon-container">
                <form-group
                  :validations="$v.form.from.notification.reminder"
                  class="form-group"
                >
                  <div slot-scope="{ errors, invalid }">
                    <div class="mt-4">
                      <b-form-group v-slot="{ ariaDescribedby }">
                        <b-form-radio-group
                          v-model="form.from.notification.reminder"
                          :options="options"
                          :aria-describedby="ariaDescribedby"
                          name="radio-options"
                        ></b-form-radio-group>
                      </b-form-group>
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
            <div class="w-100 mt-3 d-flex justify-content-end">
              <Button :loading="loading" type="submit">Actualizar</Button>
            </div>
          </form>
        </template>
      </div>
    </div>
  </div>
</template>

<script>
import moment from "moment-timezone";
import Swal from "sweetalert2";

export default {
  name: "MeetingCard",
  props: {
    meeting: {
      type: Object,
      default: () => ({}),
      required: true,
    },
  },
  mounted() {
    this.form = this.meeting;
  },
  validations: {
    form: {
      from: {
        notification: {
          title: { required: (value) => !!value },
          reminder: { required: (value) => !!value },
        },
      },
    },
  },
  data() {
    return {
      loading: false,
      options: [
        { text: "5 minutos", value: "5" },
        { text: "15 minutos", value: "15" },
        { text: "30 minutos", value: "30" },
      ],
      form: {
        to: {
          userId: "",
          name: "",
          lastname: "",
          notification: {
            title: "",
            reminder: "",
            date_at: "",
          },
        },
        from: {
          userId: "",
          name: "",
          lastname: "",
          role: "",
          notification: {
            title: "",
            reminder: "",
            date_at: "",
          },
        },
        duration: "",
        date_at: "",
        hour: "",
        class_is_for: "",
        type_class: "",
        skype: "",
        discord: "",
        tel: "",
      },
    };
  },
  methods: {
    async cancel() {
      this.loading = true;
      try {
        await this.$store.dispatch("cita/update", {
          id: this.meeting._id,
          status: 0,
        });
        this.loading = false;
        Swal.fire({
          icon: "success",
          title: "Completado",
        });
        this.meeting.status = 0;
      } catch (error) {
        console.log(error);
        this.loading = false;
        this.errors = error;
      }
    },
    isValidDate(date, hour) {
      let now = moment().tz("America/Mexico_City").toDate();

      const citaDateObj = new Date(date);
      const formattedDate = citaDateObj.toISOString().substring(0, 10);

      let parseDate = moment(
        `${moment(formattedDate).format("YYYY-MM-DD")}T${hour}`
      ).toDate();
      let citaDate = moment(parseDate);

      return citaDate.isAfter(now);
    },
    async update() {
      const dateAt = this.form.date_at;
      const hour = this.form.hour;
      this.errors = "";
      this.$v.form.$touch();
      if (this.$v.form.$error) {
        return;
      }
      this.loading = true;

      if (this.form.from?.notification.reminder) {
        this.form.from.notification.date_at = moment
          .tz(dateAt, "America/Mexico_City")
          .add(this.form.from.notification.reminder, "minutes")
          .toDate();
      }

      try {
        await this.$store.dispatch("cita/update", {
          id: this.meeting._id,
          ...this.form,
        });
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
  },
};
</script>
