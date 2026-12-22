<template>
  <div>
    <b-dropdown
      id="dropdown-1"
      class="btn btn-sm btn-icon btn-bg-light btn-active-color-primary"
      size="sm"
      no-caret
      v-if="userId !== $auth.user.id && canReport"
    >
      <template #button-content>
        <IconsElipsisHorizontal style="transform: rotate(90deg); width: 20px" />
      </template>
      <b-dropdown-item @click="showModal = true"
        >Reportar usuario</b-dropdown-item
      >
    </b-dropdown>

    <b-modal v-model="showModal" title="Reportar usuario" hide-footer>
      <b-form-group label="Motivo del reporte" v-slot="{ ariaDescribedby }">
        <form @submit.prevent="sendReport()">
          <div class="row">
            <div class="col-6">
              <b-form-radio-group
                v-model="form.reasons"
                :options="options"
                class="mb-3"
                value-field="text"
                text-field="text"
                disabled-field="notEnabled"
                multiple="false"
                required
              />
            </div>
            <div class="col-6">
              <b-form-textarea
                id="textarea"
                v-model="form.description"
                placeholder="Comentarios sobre el usuario"
                rows="3"
                max-rows="6"
              ></b-form-textarea>
            </div>
          </div>
          <div class="col-12 d-flex mt-4 justify-content-end gap-2">
            <b-button variant="danger" type="button">Cerrar</b-button>
            <b-button :disabled="loading" variant="primary" type="submit"
              >Enviar</b-button
            >
          </div>
        </form>
      </b-form-group>
    </b-modal>
  </div>
</template>

<script>
export default {
  props: {
    userId: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      loading: false,
      showModal: false,
      canReport: false,
      form: {
        userId: this.$auth.user.id,
        userReportId: this.userId,
        reasons: "",
        description: "",
      },
      options: [
        { text: "Mal uso de la plataforma", value: "Mal uso de la plataforma" },
        {
          text: "Publicación de contenido inapropiado",
          value: "Publicación de contenido inapropiado",
        },
        {
          text: "Cuent o información false",
          value: "Cuent o información false",
        },
        { text: "Acoso o Bullying", value: "Acoso o Bullying" },
      ],
    };
  },
  mounted() {
    this.canReportUser();
  },
  methods: {
    async canReportUser() {
      this.loading = true;
      try {
        const response = await this.$store.dispatch("report/can_report", {
          userId: this.userId,
        });
        this.canReport = response.data;
        this.loading = false;
      } catch (error) {
        this.loading = false;
        this.errors = error;
        console.log(error);
      }
    },
    async sendReport() {
      this.loading = true;
      try {
        const response = await this.$store.dispatch("report/create", this.form);
        this.form.reasons = "";
        this.form.description = "";
        this.showModal = false;
        location.reload();
      } catch (error) {
        this.loading = false;
        this.errors = error;
        console.log(error);
      }
    },
  },
};
</script>
