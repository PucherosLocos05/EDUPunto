<template>
  <div class="row mb-6">
    <label
      :class="{ required: required }"
      class="col-lg-4 col-form-label fw-semibold fs-6"
      >{{ label }}</label
    >
    <div class="col-lg-8">
      <div class="row">
        <slot></slot>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "FormHorizontal",
  props: {
    required: {
      type: Boolean,
      default: true,
    },
    label: {
      type: String,
      required: true,
    },
  },
};
</script>
