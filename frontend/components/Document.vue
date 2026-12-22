<template>
  <div class="card h-100">
    <!--begin::Card body-->
    <div
      class="card-body d-flex justify-content-center text-center flex-column p-8"
    >
      <!--begin::Name-->
      <a
        :href="url"
        class="text-gray-800 text-hover-primary d-flex flex-column"
        target="_blank"
      >
        <!--begin::Image-->
        <div class="symbol symbol-60px mb-5">
          <img src="/svg/pdf.svg" />
        </div>
        <!--end::Image-->
        <!--begin::Title-->
        <div class="fs-5 fw-bold mb-2">
          {{ title }}
        </div>
        <!--end::Title-->
      </a>
      <!--end::Name-->
    </div>
    <!--end::Card body-->
  </div>
</template>

<script setup>
  defineProps({
    title: {
      type: String,
      default: ''
    },
    url: {
      type: String,
      default: ''
    }
  });
</script>

