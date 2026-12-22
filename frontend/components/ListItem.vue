<template>
  <tr
    style="
      border: none !important;
      border-color: #fff !important;
      cursor: pointer;
    "
  >
    <td>
      <div class="symbol symbol-50px me-2">
        <span
          class="symbol-label d-flex justify-content-center align-item-center"
        >
          <IconsCalendar style="width: 30px" />
        </span>
      </div>
    </td>
    <td>
      <a href="#" class="text-dark fw-bold text-hover-primary mb-1 fs-6">{{
        title
      }}</a>
      <span class="text-muted fw-semibold d-block">{{ description }}</span>
    </td>
  </tr>
</template>

<script>
export default {
  name: "ListItem",
  props: {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
  },
};
</script>
