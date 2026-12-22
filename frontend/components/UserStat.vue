<template>
  <NuxtLink
    :to="`/users/${user.id}`"
    class="d-flex align-items-center flex-grow-1 position-relative"
  >
    <div class="symbol symbol-45px me-5">
      <img class="rounded-pill" :src="user.avatar" alt="" />
    </div>
    <div class="d-flex flex-column position-relative">
      <a href="#" class="text-gray-900 text-hover-primary fs-6 fw-bold">{{
        user.name
      }}</a>

      <span class="text-gray-400 fw-bold">{{ user.tel }}</span>
    </div>
  </NuxtLink>
</template>

<script>
export default {
  props: {
    user: {
      type: Object,
      default: () => ({}),
    },
  },
};
</script>
