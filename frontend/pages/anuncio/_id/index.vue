<template>
  <div class="w-100">
    <div class="container mt-3">
      <div class="w-100">
        <Breadcrumb title="Inicio" :items="items" />
      </div>
      <div class="py-4" v-if="anuncio">
        <AnuncioCard
          :profile="profile"
          :hasPendingCita="hasCitaPending"
          :anuncio="anuncio"
          :user="user"
          :rating="rating"
          :citas="citas"
        />
      </div>

      <b-skeleton-wrapper :loading="loading">
        <template #loading>
          <b-card>
            <b-skeleton width="85%"></b-skeleton>
            <b-skeleton width="55%"></b-skeleton>
            <b-skeleton width="70%"></b-skeleton>
          </b-card>
        </template>

        <div class="row mt-1 mb-8" v-if="anuncio">
          <!-- Map -->
          <div class="col-md-7">
            <CardMap :location="{ lat: anuncio.lat, lng: anuncio.lng }" />
          </div>
          <!-- EndMap -->

          <div class="col-md-5">
            <div
              class="col-12"
              v-if="cita && !isValidDate(cita.date_at, cita.hour) && canRate"
            >
              <RateEditor :anuncio-id="id" />
            </div>
            <div class="col-12">
              <Card
                :header="false"
                style="height: 400px !important; overflow-y: scroll !important"
              >
                <div class="w-100 mb-7">
                  <span class="card-label fw-bold text-dark mb-2"
                    >Sección de reseñas y calificación de los usuarios ({{
                      anuncio.reviews.length
                    }})</span
                  >
                </div>
                <div class="separator separator-dashed mb-9"></div>

                <AlertWarning
                  v-if="anuncio.reviews.length < 1"
                  error="No tienes ninguna reseña, se el primero"
                />
                <template
                  v-for="(val, key) in anuncio.reviews"
                  :v-bind:key="key + 'comments'"
                >
                  <CommentItem :comment="val" />
                </template>
              </Card>
            </div>
          </div>
        </div>
      </b-skeleton-wrapper>
    </div>
  </div>
</template>

<style scope>
.b-rating.disabled,
.b-rating:disabled {
  background: none !important;
}
</style>

<script>
import moment from "moment";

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
          text: "Detalle de anuncio",
          link: "",
        },
      ],
      hasCitaPending: null,
      cita: null,
      anuncio: null,
      user: null,
      profile: null,
      rating: 0,
      canRate: true,
      loading: false,
      citas: 0,
      form: {
        rate: null,
        body: "",
      },
    };
  },
  mounted() {
    this.load();
  },
  methods: {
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
    calculateAverage(comments) {
      let sum = comments.reduce(function (total, comment) {
        return total + comment.rate;
      }, 0);

      return sum / comments.length;
    },
    async load() {
      this.loading = true;
      try {
        const { data } = await this.$store.dispatch("anuncios/get", this.id);
        this.anuncio = data.anuncio;
        this.user = data.user;
        this.profile = data.profile;
        this.hasCitaPending = data.hasCitaPending;
        this.citas = data.citas;
        this.canRate = !this.anuncio.reviews.find(
          (el) => el.user.userId == this.$auth.user.id
        );
        this.rating = this.calculateAverage(this.anuncio.reviews);
        this.cita = data.myCita;
        this.loading = false;
      } catch (error) {
        this.loading = false;
        console.log(error);
      }
    },
  },
};
</script>
