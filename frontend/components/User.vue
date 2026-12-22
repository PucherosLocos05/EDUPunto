<template>
  <div class="card p-3">
    <div class="d-flex align-items-center">
      <div class="d-flex align-items-center flex-grow-1">
        <div class="symbol symbol-45px me-5">
          <img :src="user.avatar" alt="" />
        </div>
        <div class="d-flex flex-column">
          <a href="#" class="text-gray-900 text-hover-primary fs-6 fw-bold">{{
            user.name
          }}</a>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "User",
  props: {
    user: {
      type: Object,
      required: true,
    },
  },
};
</script>
