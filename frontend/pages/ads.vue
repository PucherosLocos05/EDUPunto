<template>
  <div class="">
    <Breadcrumb title="Mis anuncios" :items="items" />
    <div class="row justify-content-between">
      <div class="row" v-if="anuncios">
        <b-skeleton-wrapper :loading="loading">
          <template #loading>
            <b-card>
              <b-skeleton width="85%"></b-skeleton>
              <b-skeleton width="55%"></b-skeleton>
              <b-skeleton width="70%"></b-skeleton>
            </b-card>
          </template>
          <b-alert
            v-if="anuncios.length < 1 && !loading"
            show
            variant="warning"
          >
            No Existen anuncios
          </b-alert>
          <div class="col-md-4 mb-3" v-for="(val, key) in anuncios" @key="key">
            <NuxtLink :to="`/anuncio/${val._id}`">
              <AnuncioSimple :anuncio="val">
                <div class="d-flex gap-3 mt-3">
                  <table class="table border-none">
                    <thead class="border-none">
                      <tr>
                        <th>F. de tomar la clase</th>
                        <th>Estado</th>
                        <th>Muncipio</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Presencial</td>
                        <td>México</td>
                        <td>Estado de méxico</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div class="w-100 mt-2">
                  <div class="d-flex gap-8 align-items-center">
                    <div class="item">
                      <span class="fw-bold"
                        >{{ val.reviews.length }} Comentarios</span
                      >
                    </div>
                    <div class="item">
                      <b-form-rating
                        size="sm"
                        :value="calculateAverage(val.reviews)"
                        no-border
                        inline
                        disabled
                        color="#ff8800"
                      ></b-form-rating>
                    </div>
                  </div>
                </div>
              </AnuncioSimple>
            </NuxtLink>
            <div class="d-flex gap-3 mt-3">
              <ButtonLink :link="`/anuncio/${val._id}/edit`" variant="default"
                >Editar</ButtonLink
              >
              <Button @click.native="deleteAnuncio(val._id)" variant="danger"
                >Eliminar</Button
              >
              <NuxtLink :to="`/analytics/${val._id}`" class="btn btn-primary"
                >Impacto</NuxtLink
              >
            </div>
          </div>
        </b-skeleton-wrapper>
      </div>
    </div>
  </div>
</template>

<script>
import Swal from "sweetalert2";
export default {
  name: "Ads",
  layout: "profile",
  data() {
    return {
      anuncios: [],
      loading: false,
      items: [
        {
          text: "Inicio",
          link: "/home",
        },
        {
          text: "Mis anuncios",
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
        this.anuncios = data.anuncios;
        this.loading = false;
      } catch (error) {
        this.loading = false;
        console.log(error);
      }
    },
    calculateAverage(comments) {
      let sum = comments.reduce(function (total, comment) {
        return total + comment.rate;
      }, 0);

      return sum / comments.length;
    },
    async deleteAnuncio(id) {
      Swal.fire({
        title: "¿Estas seguro que deseas eliminar el anuncio?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Si, eliminar",
      }).then(async (result) => {
        if (result.isConfirmed) {
          await this.$store.dispatch("anuncios/delete", id);
          this.getAnuncios();
          Swal.fire("¡Eliminado!", "Anuncio eliminado con exito", "success");
        }
      });
    },
  },
};
</script>
