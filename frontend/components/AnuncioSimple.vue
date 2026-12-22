<template>
  <div class="card">
    <div
      class="card-img"
      :style="`height: 150px;background: url(${anuncio.picture}) center / cover`"
    ></div>
    <div class="card-body position-relative">
      <h2
        style="font-size: 1.1rem"
        class="fw-bold card-title"
        v-if="anuncio.userId && anuncio.userId.name"
      >
        {{ anuncio.userId.name }}
      </h2>
      <IconsFire
        v-if="anuncio.en_racha"
        class="text-primary"
        style="width: 30px; position: absolute; top: 3%; right: 5%"
      />
      <h4 class="fw-bold" style="font-size: 0.9rem">
        {{ anuncio.title }}
      </h4>
      <p class="text-muted">
        {{ anuncio.description }}
      </p>
      <slot></slot>
    </div>
  </div>
</template>

<script>
export default {
  name: "CardAnuncio",
  props: {
    anuncio: {
      type: Object,
      default: () => ({}),
      required: true,
    },
  },
};
</script>
