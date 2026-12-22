<template>
  <b-card
    class="card h-xl-100"
    :header-class="classHeader"
    footer-class="card-footer d-flex justify-content-end py-6 px-9"
  >
    <template #header v-if="header">
      <slot name="header"></slot>
    </template>
    <b-card-text class="py-2">
      <slot></slot>
    </b-card-text>
    <template #footer v-if="footer">
      <slot name="footer"></slot>
    </template>
  </b-card>
</template>

<script>
export default {
  props: {
    footer: {
      type: Boolean,
      default: false,
    },
    header: {
      type: Boolean,
      default: true,
    },
    classHeader: {
      type: String,
      default: "card-header border-0 pt-5",
    },
  },
};
</script>
