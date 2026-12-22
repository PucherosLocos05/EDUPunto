<template>
<div>
  <b-select
    class="form-select form-select-lg form-select-solid py-4 h-100"
    :options="options"
    v-model="inputValue"
  ></b-select>
    <small class="form-text text-danger" v-if="is_invalid">
      <slot name="text_error">
        {{ error_description }}
      </slot>
    </small>
</div>
</template>

<script>
export default {
  props: {
    recommendations: {
      type: Array,
      default: () => [],
    },
    error_description: {
      type: String,
      default: "",
    },
    is_invalid: {
      type: Boolean,
      default: false,
    },
    options: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      inputValue: null,
    };
  },
  watch: {
    inputValue(value) {
      this.$emit("input", value);
    },
  },
};
</script>
