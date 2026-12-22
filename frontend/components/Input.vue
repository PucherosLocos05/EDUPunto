<template>
    <div>
        <input class="form-control form-control-lg form-control-solid" v-model="inputValue" :value="inputValue"
            :class="[{ is_invalid: is_invalid }]" :disabled="disabled" :placeholder="placeholder" :required="required"
            :type="type" />
    </div>
</template>

<style>
    .is_invalid {
        border: 1px solid red !important;
    }
</style>

<script>
    export default {
        props: {
            customClass: {
                type: String,
                default: null,
            },
            type: {
                type: String,
                default: "text",
            },
            recommendations: {
                type: Array,
                default: () => [],
            },
            required: {
                type: Boolean,
                default: false,
            },
            placeholder: {
                type: String,
                default: "",
            },
            disabled: {
                type: Boolean,
                default: false,
            },
            required: {
                type: Boolean,
                default: false,
            },
            error_description: {
                type: String,
                default: "",
            },
            value: {
                type: String,
                default: "",
            },
            is_invalid: {
                type: Boolean,
                default: false,
            },
        },
        data() {
            return {
                inputValue: "",
            };
        },
        created() {
            if (this.value) {
                this.$emit('input', this.value);
            }
        },
        watch: {
            inputValue(value) {
                this.$emit("input", value);
            },
        },
    };
</script>
