<template>
  <div class="card mb-2">
    <div class="card-body pb-0">
      <NuxtLink
        :to="`/users/${$auth.user.id}`"
        class="d-flex align-items-center"
      >
        <div class="d-flex align-items-center flex-grow-1">
          <div class="symbol symbol-45px me-5">
            <img :src="$auth.user.avatar" alt="" />
          </div>
          <div class="d-flex flex-column">
            <a href="#" class="text-gray-900 text-hover-primary fs-6 fw-bold">{{
              $auth.user.name
            }}</a>
            <span class="text-muted">{{ $auth.user.email }}</span>
          </div>
        </div>
      </NuxtLink>
      <div class="separator separator-dashed mb-3 mt-8"></div>
      <form
        @submit.prevent="addComment()"
        class="ql-quil ql-quil-plain pb-3 mt-2"
      >
        <div class="d-flex justify-content-start">
          <b-form-rating no-border inline v-model="form.rate"></b-form-rating>
        </div>
        <div class="w-full mb-2">
          <textarea
            v-model="form.body"
            class="border-bottom mt-5 form-control"
            placeholder="Escribe un comentario"
            cols="5"
            rows="5"
          ></textarea>
        </div>
        <div class="w-100 mt-8">
          <Button type="submit" :loading="loading">Comentar</Button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    anuncioId: String,
  },
  data() {
    return {
      loading: false,
      form: {
        body: "",
        rate: 0,
        user: {
          userId: "",
          name: "",
          avatar: "",
        },
      },
    };
  },
  methods: {
    formReset() {
      this.loading = false;
      this.form.body = "";
      this.form.rate = 0;
    },
    async addComment() {
      this.loading = true;
      try {
        this.form.user.userId = this.$auth.user.id;
        this.form.user.name = this.$auth.user.name;
        this.form.user.avatar = this.$auth.user.avatar;
        const { data } = await this.$store.dispatch("anuncios/addComment", {
          _id: this.anuncioId,
          ...this.form,
        });
        this.formReset();
        location.reload();
      } catch (err) {
        this.loading = false;
        console.log(err);
      }
    },
  },
};
</script>
