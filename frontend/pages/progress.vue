<template>
  <div class="">
    <Breadcrumb title="Mi Estatus" :items="items" />
    <div class="row justify-content-between">
      <div class="row">
        <div class="col-6">
          <h4 class="fw-bold">Tu status actual es:</h4>
          <StatusAsesor />
        </div>
        <div class="col-6">
          <h4 class="fw-bold">Tu siguiente status es:</h4>
          <NextStatusAsesor />
        </div>
        <div class="col-12 mt-4">
          <h4 class="fw-bold text-center">
            Completa las siguientes misiones para subir de Estatus y recibir
            beneficios ¡Animo!
          </h4>
        </div>
        <div class="col-12">
          <AsesorProgress />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "Progress",
  layout: "profile",
  data() {
    return {
      items: [
        {
          text: "Inicio",
          link: "/home",
        },
        {
          text: "Mi Estatus",
          link: "",
        },
      ],
    };
  },
};
</script>
