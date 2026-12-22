<template>
  <li class="breadcrumb-item text-gray-600">
    <NuxtLink
      :to="item.link"
      v-if="item.link"
      class="text-gray-600 text-hover-primary"
      >{{ item.text }}</NuxtLink
    >
    <span class="text-gray-500" v-else>{{ item.text }}</span>
  </li>
</template>

<script>
export default {
  name: "BreadcrumbItem",
  props: {
    item: {
      type: Object,
      default: () => {},
      required: true,
    },
  },
};
</script>
