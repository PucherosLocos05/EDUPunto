<template>
  <div class="card">
    <div class="card-body">
      <h4 class="fw-bold text-center" style="font-size: .9rem">
        {{ title }}
      </h4>
      <div class="w-100 py-2">
        <b-progress
          :value="value"
          :max="max"
          show-progress
          animated
          :variant="variant"
          class="bg-secondary"
        ></b-progress>
      </div>
      <div class="w-100 text-center">{{ value }}/{{ max }}</div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ProgressCard",
  props: {
    title: {
      type: String,
      required: true,
    },
    variant: {
      type: String,
      default: "primary",
      required: false,
    },
    max: {
      type: Number,
      default: 100,
      required: true,
    },
    value: {
      type: Number,
      default: 0,
      required: true,
    },
  },
};
</script>
