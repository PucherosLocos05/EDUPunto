<template>
  <div>
    <span class="badge badge-primary">
      <span>{{ status }}</span>
    </span>
  </div>
</template>

<script>
export default {
  props: {
    userId: {
      type: String,
    },
  },
  data() {
    return {
      status: "Asesor",
    };
  },
  mounted() {
    this.load();
  },
  methods: {
    async load() {
      this.loading = true;
      const user = this.userId ? this.userId : this.$auth.user.id;

      try {
        const { data } = await this.$store.dispatch("user/status", user);
        this.status = data.statusAsesor;
      } catch (error) {
        this.loading = false;
        console.log(error);
      }
    },
  },
};
</script>
