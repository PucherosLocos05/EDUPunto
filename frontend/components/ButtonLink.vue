<template>
  <NuxtLink class="btn btn-light btn-active-light-primary me-2" :to="link">
    <slot></slot>
  </NuxtLink>
</template>

<script>
export default {
  name: "ButtonLink",
  props: {
    link: {
      type: String,
      required: true,
    },
  },
};
</script>
