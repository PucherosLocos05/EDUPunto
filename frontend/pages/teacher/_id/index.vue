<template>
  <div class="">
    <div class="d-flex flex-column flex-column-fluid container-fluid">
      <div class="content flex-column-fluid">
        {{ user }}
      </div>
    </div>
  </div>
</template>

<script>
export default {
  layout: "app",
  asyncData({ route, params }) {
    const { id } = route.params;

    return {
      id,
    };
  },
  data() {
    return {
      user: null,
    };
  },
  async mounted() {
    const { data } = await this.$store.dispatch("profile/get", this.id);
    this.user = data;
  },
};
</script>
