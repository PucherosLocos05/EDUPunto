<template>
<NuxtLink :to="`/anuncio/${review._id}`">
  <div class="card mb-3" style="cursor: pointer">
    <div class="card-body">
      <div class="d-flex align-items-center justify-content-between gap-5">
        <h4 class="fw-bold">{{ review.body }}</h4>
        <b-form-rating
          no-border
          inline
          disabled
          color="#ff8800"
          :value="review.rate"
        ></b-form-rating>
      </div>
      <div class="w-100 py-2 d-flex gap-4 align-items-center">
        <div class="symbol symbol-30px symbol-md-40px">
          <img :src="review.user.avatar" alt="image" />
        </div>
        <div class="w-100">
          <span class="fw-bold">{{ review.user.name }}</span>
          <p>
            {{ review.body }}
          </p>
        </div>
      </div>
    </div>
  </div>
</NuxtLink>
</template>

<script>
export default {
  name: "ReviewComment",
  props: {
    review: {
      type: Object,
      default: () => ({}),
      required: true,
    },
  },
};
</script>
