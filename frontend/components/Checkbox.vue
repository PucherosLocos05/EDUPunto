<template>
  <b-form-checkbox
    :id="`id-${label}`"
    v-model="modelValue"
    :name="`name-${label}`"
    :value="value"
    :unchecked-value="!value"
  >
  </b-form-checkbox>
</template>

<script>
export default {
  props: {
    label: {
      type: String,
      required: true,
    },
    value: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      modelValue: "",
    };
  },
  watch: {
    inputValue() {
      this.$emit("input", this.inputValue);
    },
  },
};
</script>
