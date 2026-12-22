<template>
    <div id="kt_header" class="header">
        <div class="container-fluid d-flex flex-stack">
            <div class="d-flex align-items-center me-5">
                <div class="d-lg-none btn btn-icon btn-active-color-white w-30px h-30px ms-n2 me-3"
                    id="kt_aside_toggle">
                    <span class="svg-icon svg-icon-2">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M21 7H3C2.4 7 2 6.6 2 6V4C2 3.4 2.4 3 3 3H21C21.6 3 22 3.4 22 4V6C22 6.6 21.6 7 21 7Z"
                                fill="currentColor"></path>
                            <path opacity="0.3"
                                d="M21 14H3C2.4 14 2 13.6 2 13V11C2 10.4 2.4 10 3 10H21C21.6 10 22 10.4 22 11V13C22 13.6 21.6 14 21 14ZM22 20V18C22 17.4 21.6 17 21 17H3C2.4 17 2 17.4 2 18V20C2 20.6 2.4 21 3 21H21C21.6 21 22 20.6 22 20Z"
                                fill="currentColor"></path>
                        </svg>
                    </span>
                </div>
                <a href="/home">
                    <img alt="Logo" src="/img/image.png" class="h-25px h-lg-30px">
                </a>
            </div>
            <div class="d-flex align-items-center flex-shrink-0">
                <div class="d-flex align-items-center ms-1" id="kt_header_user_menu_toggle">
                    <div class="btn btn-flex align-items-center bg-hover-white bg-hover-opacity-10 py-2 px-2 px-md-3"
                        data-kt-menu-trigger="click" data-kt-menu-attach="parent" data-kt-menu-placement="bottom-end">
                        <div class="d-none d-md-flex flex-column align-items-end justify-content-center me-2 me-md-4">
                            <span class="text-muted fs-8 fw-semibold lh-1 mb-1">{{ $auth.user.name }}</span>
                            <span class="text-white fs-8 fw-bold lh-1">{{ $auth.user.username }}</span>
                        </div>
                        <div class="symbol symbol-30px symbol-md-40px">
                            <img :src="$auth.user.avatar" alt="image">
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
