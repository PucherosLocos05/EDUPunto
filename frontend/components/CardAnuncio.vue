<template>
  <div class="d-flex align-items-sm-center mb-7">
    <div class="symbol symbol-60px symbol-2by3 me-4">
      <div
        class="symbol-label"
        :style="`background-image: url(${anuncio.picture})`"
      ></div>
    </div>
    <div class="d-flex flex-row-fluid flex-wrap align-items-center">
      <div class="flex-grow-1 me-2">
        <div class="d-flex w-100 align-items-center justify-content-between">
          <a href="#" class="text-gray-800 fw-bold text-hover-primary fs-6">{{
            anuncio.title
          }}</a>
          <IconsFire
            v-if="anuncio.en_racha"
            class="text-primary"
            style="width: 20px"
          />
        </div>
        <span class="text-muted fw-semibold d-block pt-1">
          {{ anuncio.about.slice(0, 20) + "..." }}
        </span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    anuncio: {
      type: Object,
      default: () => {},
    },
  },
};
</script>
