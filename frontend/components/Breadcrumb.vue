<template>
  <div class="page-title d-flex flex-column me-3 w-100 py-8">
    <h1 class="d-flex text-dark fw-bold my-1 fs-3">{{ title }}</h1>
    <ul
      v-if="items && items.length > 0"
      class="breadcrumb breadcrumb-dot fw-semibold text-gray-600 fs-7 my-1"
    >
      <template v-for="(item, key) in items">
        <BreadcrumbItem :item="item" @key="key" />
      </template>
    </ul>
  </div>
</template>

<script>
export default {
  name: "Breadcrumb",
  props: {
    title: {
      type: String,
      default: "",
    },
    items: {
      type: Array,
      default: () => [],
      required: true,
    },
  },
};
</script>
