<template>
  <div
    class="d-flex mb-10"
    :class="isYou ? 'justify-content-end' : 'justify-content-start'"
  >
    <div class="d-flex flex-column align-items-start">
      <div class="d-flex align-items-center mb-2">
        <div class="symbol symbol-35px symbol-circle">
          <img alt="Pic" :src="chat.user.avatar" />
        </div>
        <div class="ms-3">
          <a
            href="#"
            class="fs-5 fw-bold text-gray-900 text-hover-primary me-1"
            >{{ chat.user.name }}</a
          >
          <span class="text-muted fs-7 mb-1">{{ chat.date }}</span>
        </div>
      </div>
      <div
        class="p-5 rounded text-dark fw-semibold mw-lg-400px text-start"
        :class="isYou ? 'bg-light-primary' : 'bg-light-info'"
      >
        <div v-html="chat.message"></div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "ChatContact",
  props: {
    chat: {
      type: Object,
      default: () => ({}),
      required: true,
    },
    isYou: {
      type: Boolean,
      default: false,
    },
  },
};
</script>
