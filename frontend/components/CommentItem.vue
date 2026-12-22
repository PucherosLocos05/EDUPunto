<template>
  <NuxtLink :to="`/users/${comment.user.userId}`" class="d-flex mb-5">
    <div class="symbol symbol-45px me-5">
      <img :src="comment.user.avatar" alt="" />
    </div>
    <div class="d-flex flex-column flex-row-fluid">
      <div class="d-flex flex-column align-items-start mb-1">
        <a href="#" class="text-gray-800 text-hover-primary fw-bold me-2">{{
          comment.user.name
        }}</a>
        <div style="width: 8%">
          <b-form-rating
            class="p-0 m-0"
            style="min-height: 0px"
            no-border
            size="sm"
            disabled
            variant="warning"
            v-model="comment.rate"
          ></b-form-rating>
        </div>
      </div>
      <span class="text-gray-800 fs-7 fw-normal pt-1">{{ comment.body }}</span>
    </div>
  </NuxtLink>
</template>

<script>
export default {
  name: "CommentItem",
  props: {
    comment: {
      type: Object,
      default: () => ({}),
      required: true,
    },
  },
};
</script>
