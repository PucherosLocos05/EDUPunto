<template>
  <div class="">
    <Breadcrumb title="Mis Evaluaciones" :items="items" />
    <div class="row justify-content-between">
      <div
        class="col-md-6 p-2"
        style="max-height: 550px; overflow: hidden; overflow-y: scroll"
      >
        <AlertWarning
          error="Todavia no tienes evaluaciones."
          v-if="evaluations.length < 1"
        />
        <template v-for="(val, key) in evaluations" @key="key">
          <ReviewComment :review="val" />
        </template>
      </div>
      <div class="col-md-5">
        <CardUser :user="$auth.user" />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "Evaluations",
  layout: "profile",
  data() {
    return {
      evaluations: [],
      reviews: [],
      items: [
        {
          text: "Inicio",
          link: "/home",
        },
        {
          text: "Mis Evaluaciones",
          link: "",
        },
      ],
    };
  },
  mounted() {
    this.getAnuncios();
  },
  methods: {
    async getAnuncios(query = null) {
      this.loading = true;
      try {
        const query = { userId: this.$auth.user.id };
        const { data } = await this.$store.dispatch("anuncios/list", query);
        data.anuncios.map((el) => {
          if (el.reviews) {
            el.reviews.map((x) => {
              this.evaluations.push({
                _id: el._id,
                title: el.title,
                picture: el.picture,
                ...x,
              });
            });
          }
        });
        this.loading = false;
      } catch (error) {
        this.loading = false;
        console.log(error);
      }
    },
  },
};
</script>
