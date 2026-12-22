<template>
  <div>
    <b-modal id="teacher-notification" title="Promocionate!" hide-footer>
      <p>
        {{ notificationMessage }}
      </p>
      <div class="w-100 d-flex gap-2 justify-content-center">
        <b-button @click="sendPromo()" variant="primary">
          Promocionate
        </b-button>
        <b-button @click="closeTeacherModal()" variant="danger">
          Ignorar
        </b-button>
      </div>
    </b-modal>
    <b-modal id="student-notification" title="Puede interesarte" hide-footer>
      <p>
        {{ notificationMessage }}
      </p>
      <div class="w-100 d-flex gap-2 justify-content-center">
        <b-button @click="acceptPromo()" variant="primary">
          Contactar
        </b-button>
        <b-button @click="closeStudenModal()" variant="danger">
          Ignorar
        </b-button>
      </div>
    </b-modal>
    <Nuxt></Nuxt>
  </div>
</template>

<script>
import Pusher from "pusher-js";
import Swal from "sweetalert2";

export default {
  middleware: "auth",
  head() {
    return {
      title: "EduPunto",
      bodyAttrs: {
        class: "header-fixed header-tablet-and-mobile-fixed",
      },
    };
  },
  data() {
    return {
      showTeacherNotification: true,
      notificationMessage: null,
      notificationId: null,
      anuncioId: null,
    };
  },
  async mounted() {
    var pusher = new Pusher("6a6cb0f71af6c2618230", {
      cluster: "us2",
    });

    var channel = pusher.subscribe("notification");
    let vm = this;

    channel.bind("newNotification", function (data) {
      vm.notificationMessage = data.message;
      vm.notificationId = data._id;
      if (data.teachers.includes(vm.$auth.user.id)) {
        vm.$bvModal.show("teacher-notification");
      }
    });

    channel.bind("showPromo", function (data) {
      vm.notificationMessage = data.message;
      vm.notificationId = data._id;
      vm.anuncioId = data.anuncios[0];
      if (data.student == vm.$auth.user.id) {
        vm.$bvModal.show("student-notification");
      }
    });

    channel.bind("acceptNotification", function (data) {
      vm.closeTeacherModal();
      Swal.fire("", data.message, "success");
    });
  },
  methods: {
    logout() {
      this.$auth.logout();
      this.$router.push("/login");
    },
    async sendPromo() {
      try {
        const { data } = await this.$store.dispatch("notifications/sendPromo", {
          _id: this.notificationId,
        });
        this.closeTeacherModal();
      } catch (error) {
        this.loading = false;
        console.log(error);
      }
    },
    async acceptPromo() {
      try {
        const { data } = await this.$store.dispatch(
          "notifications/accept_promo",
          {
            _id: this.notificationId,
          }
        );
        this.closeStudenModal();
        this.$router.push(`/anuncio/${this.anuncioId}`);
      } catch (error) {
        this.loading = false;
        console.log(error);
      }
    },
    closeTeacherModal() {
      this.$bvModal.hide("teacher-notification");
    },
    closeStudenModal() {
      this.$bvModal.hide("student-notification");
    },
  },
};
</script>
