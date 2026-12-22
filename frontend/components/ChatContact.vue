<template>
  <div class="d-flex flex-stack py-4" v-if="user()">
    <div class="d-flex align-items-center">
      <div class="symbol symbol-45px symbol-circle">
        <span class="symbol-label bg-light-danger text-danger fs-6 fw-bolder">{{
          initialName(user().name)
        }}</span>
      </div>
      <div class="ms-5">
        <a href="#" class="fs-5 fw-bold text-gray-900 text-hover-primary mb-2">
          {{ user().name }}
        </a>
        <div class="fw-semibold text-muted">
          {{ user().email }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ChatContact",
  props: {
    contact: {
      type: Object,
      required: true,
    },
  },
  methods: {
    initialName(name) {
      return name.slice(0, 1);
    },
    user() {
      return this.contact.participants.find(
        (el) => el._id != this.$auth.user.id
      );
    },
  },
};
</script>
