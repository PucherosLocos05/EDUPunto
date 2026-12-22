<template>
  <NuxtLink :to="`/users/${user.id}`" class="card">
    <div class="card-body d-flex flex-center flex-column pt-12 p-9">
      <ReportUser v-if="$auth.user.id !== user.id" :userId="user.id" />

      <div class="symbol symbol-65px symbol-circle mb-5">
        <img :src="user.avatar" alt="image" class="img-fluid" />
        <div
          class="bg-success position-absolute border border-4 border-body h-15px w-15px rounded-circle translate-middle start-100 top-100 ms-n3 mt-n3"
        ></div>
      </div>
      <a
        href="#"
        class="fs-4 text-gray-800 text-hover-primary fw-bold mb-0 text-center"
        >{{ user.name }} {{ user.lastname }}</a
      >
      <div class="fw-semibold text-gray-400 mb-6">
        {{ description }}
      </div>
    </div>
  </NuxtLink>
</template>

<style>
.btn.dropdown-toggle.btn-secondary.btn-sm.dropdown-toggle-no-caret {
  padding: 4px !important;
}
</style>

<script>
export default {
  props: {
    description: {
      type: String,
      default: "",
    },
    user: {
      type: Object,
      default: () => {},
      required: true,
    },
  },
};
</script>
