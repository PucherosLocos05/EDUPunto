<template>
    <b-button :variant="variant" :size="size" :disabled="loading">
        <template v-if="!loading">
            <slot />
        </template>
        <b-spinner v-if="loading" label="Cargando..."></b-spinner>
    </b-button>
</template>

<script>
    export default {
        props: {
            loading: {
                type: Boolean,
                default: false,
            },
            variant: {
                type: String,
                default: "primary",
            },
            size: {
                type: String,
                default: "md",
            },
            variant: {
                type: String,
                default: "primary",
            },
        },
    };
</script>
