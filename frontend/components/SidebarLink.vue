<template>
  <div class="menu-item menu-accordion">
    <NuxtLink :to="link" class="menu-link" :class="{ active: isLinkActive }">
      <span class="menu-icon">
        <!-- Icon -->
        <span class="svg-icon svg-icon-2">
          <slot name="icon"></slot>
        </span>
      </span>
      <span class="menu-title">{{ title }}</span>
    </NuxtLink>
  </div>
</template>

<script>
export default {
  name: "SidebarLink",
  props: {
    link: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
  },
  data() {
    return {
      isActive: false,
    };
  },
  computed: {
    isLinkActive() {
      return this.$route.path === this.link;
    },
  },
  methods: {
    toggleActive() {
      this.isActive = !this.isActive;
    },
  },
};
</script>
