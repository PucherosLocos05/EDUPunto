<template>
  <div id="kt_aside" class="aside card">
    <div class="aside-menu flex-column-fluid px-4">
      <div class="hover-scroll-overlay-y my-5 pe-4 me-n4" style="height: 100%">
        <div
          class="menu menu-column menu-rounded menu-sub-indention fw-semibold fs-6"
          id="#kt_aside_menu"
          data-kt-menu="true"
        >
          <SidebarLink link="/home" title="Incio">
            <template #icon>
              <IconsHome class="w-10" />
            </template>
          </SidebarLink>
          <template v-if="$auth.user && $auth.user.role == 'alumno'">
            <SidebarLink link="/config" title="Mi perfil">
              <template #icon>
                <IconsUser class="w-10" />
              </template>
            </SidebarLink>
            <SidebarLink link="/panel" title="Panel">
              <template #icon>
                <IconsUser class="w-10" />
              </template>
            </SidebarLink>
            <SidebarLink link="/mis-citas" title="Mis citas">
              <template #icon>
                <IconsCalendar class="w-10" />
              </template>
            </SidebarLink>
            <SidebarLink link="/mis-mensajes" title="Mis mensajes">
              <template #icon>
                <IconsMessages class="w-10" />
              </template>
            </SidebarLink>
          </template>
          <template v-if="$auth.user && $auth.user.role == 'maestro'">
            <SidebarLink link="/profile" title="Panel de control">
              <template #icon>
                <IconsUser class="w-10" />
              </template>
            </SidebarLink>
            <SidebarLink link="/inbox" title="Mis mensajes">
              <template #icon>
                <IconsMessages class="w-10" />
              </template>
            </SidebarLink>
            <SidebarLink link="/settings" title="Mi Perfil">
              <template #icon>
                <IconsUser class="w-10" />
              </template>
            </SidebarLink>
            <SidebarLink link="/ads" title="Mis Anuncios">
              <template #icon>
                <IconsPanel class="w-10" />
              </template>
            </SidebarLink>
            <SidebarLink link="/evaluations" title="Mis Evaluaciones">
              <template #icon>
                <IconsRating class="w-10" />
              </template>
            </SidebarLink>
            <SidebarLink link="/meeting" title="Mis Citas">
              <template #icon>
                <IconsCalendar class="w-10" />
              </template>
            </SidebarLink>
            <SidebarLink link="/progress" title="Mis Estatus">
              <template #icon>
                <IconsStatus class="w-10" />
              </template>
            </SidebarLink>
            <SidebarLink link="/asesor-profile" title="Asesor al día">
              <template #icon>
                <IconsAsesor class="w-10" />
              </template>
            </SidebarLink>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>
