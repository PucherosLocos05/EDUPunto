<template>
  <div class="card">
    <div class="card-body d-flex flex-center flex-column py-9 px-5">
      <div class="symbol symbol-65px symbol-circle mb-5">
        <div class="symbol symbol-30px symbol-md-40px">
          <img :src="$auth.user.avatar" alt="image" />
        </div>
        <div
          class="bg-success position-absolute rounded-circle translate-middle start-100 top-100 border border-4 border-body h-15px w-15px ms-n3 mt-n3"
        ></div>
      </div>

      <NuxtLink
        class="fs-4 text-gray-800 text-hover-primary fw-bold mb-4"
        to="profile"
        v-if="$auth.user && $auth.user.role == 'maestro'"
      >
        Mi usuario</NuxtLink
      >
      <NuxtLink
        class="fs-4 text-gray-800 text-hover-primary fw-bold mb-4"
        to="config"
        v-if="$auth.user && $auth.user.role == 'alumno'"
      >
        Mi usuario</NuxtLink
      >

      <template>
        <NuxtLink
          class="btn btn-sm btn-light-primary"
          to="/teacher/register"
          v-if="$auth.user && $auth.user.role == 'alumno'"
        >
          Crear clase
        </NuxtLink>
        <NuxtLink
          class="btn btn-sm btn-light-primary"
          to="/clases/create"
          v-if="$auth.user && $auth.user.role == 'maestro'"
        >
          Crear clase
        </NuxtLink>
        <Button
          @click.native="$auth.logout()"
          class="btn btn-sm btn-light-danger mt-3"
        >
          Cerrar sesión
        </Button>
      </template>
    </div>
  </div>
</template>
