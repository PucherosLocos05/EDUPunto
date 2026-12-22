<template>
  <NuxtLink :to="href">
    <img src="/img/back.png" style="width: 4%" alt="" />
  </NuxtLink>
</template>

<script>
export default {
  props: {
    href: {
      type: String,
      default: "/",
    },
  },
};
</script>
