<template>
  <div class="wrapper d-flex flex-column flex-row-fluid">
    <Navbar />
    <div class="d-flex flex-column-fluid">
      <Sidebar />
      <div class="d-flex flex-column flex-column-fluid container-fluid">
        <div class="content flex-column-fluid">
          <Nuxt></Nuxt>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  middleware: ["auth", "teacher"],
  head() {
    return {
      title: "Panel",
      bodyAttrs: {
        class: "header-fixed header-tablet-and-mobile-fixed",
      },
    };
  },
  methods: {
    logout() {
      this.$auth.logout();
      this.$router.push("/login");
    },
  },
};
</script>
