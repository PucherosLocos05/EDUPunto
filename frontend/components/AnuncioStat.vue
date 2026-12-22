<template>
  <div class="d-flex flex-wrap">
    <div
      class="border border-gray-300 border-dashed rounded min-w-125px py-3 px-4 me-6 mb-3"
    >
      <div class="d-flex align-items-center">
        <div class="fs-4 fw-bold">{{ title }}</div>
      </div>
      <div class="fw-semibold fs-6 text-gray-400">{{ label }}</div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    label: {
      type: String | Number,
      default: "Label",
    },
    title: {
      type: String | Number,
      default: "Title",
    },
  },
};
</script>
