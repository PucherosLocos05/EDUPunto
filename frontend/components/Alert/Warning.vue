<template>
  <div class="alert alert-warning">
    <div class="d-flex flex-stack flex-grow-1">
      <div class="fw-semibold">
        <h4 class="text-gray-900 fw-bold">Oops</h4>
        <div class="fs-6 text-gray-700">{{ error }}</div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "AlertWarningComponent",
  props: {
    error: {
      type: String,
    },
  },
};
</script>
