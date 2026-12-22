<template>
  <div class="alert alert-danger">
    <div class="d-flex flex-stack flex-grow-1">
      <div class="fw-semibold">
        <h4 class="text-gray-900 fw-bold">Oops</h4>
        <template v-if="isArray(errors)">
          <ul>
            <!-- <li v-for="(error, key) in errorMsg" v-bind:key="key" class="m-0">{{ $t(error) }}</li> -->
            <li
              v-for="(error, key) in errors"
              v-bind:key="key"
              class="fs-6 text-gray-700 mb-0"
            >
              {{ error }}
            </li>
          </ul>
        </template>
        <template v-else>
          <div class="fs-6 text-gray-700">{{ errors }}</div>
        </template>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "AlertErrorComponent",
  data() {
    return {
      errors: null,
    };
  },
  mounted() {
    this.sanitizeErrors();
  },
  props: {
    errorMsg: {
      type: "",
    },
  },
  methods: {
    isArray(errors) {
      return Array.isArray(errors);
    },
    sanitizeErrors() {
      this.errors = this.$error.sanitize(this.errorMsg);
    },
  },
};
</script>
