<script>
import { template, templateSettings } from "lodash";

const lang = {
  validation: {
    alpha: "Sólo caracteres alfanuméricos",
    email: "Debe ser una dirección de correo electrónico válida",
    minLength: "Debe tener como minimo {{min}} caracteres.",
    maxLength: "Debe tener como máximo {{max}} caracteres.",
    required: "Este campo es requerido",
    requiredIf: "Este campo es requerido",
    sameAsPassword: "Las contraseñas no coinciden",
  },
};

// curly brace syntax
templateSettings.interpolate = /{{([\s\S]+?)}}/g;

const TEMPLATES_MAP = lang.validation;

export default {
  props: {
    validations: {
      required: true,
      type: Object,
    },
  },

  computed: {
    errors() {
      if (!this.invalid) {
        return [];
      }

      return Object.keys(this.validations.$params).reduce(
        (errors, validator) => {
          if (!this.validations[validator]) {
            const compiled = template(TEMPLATES_MAP[validator]);

            errors.push(compiled(this.validations.$params[validator]));
          }

          return errors;
        },
        []
      );
    },

    invalid() {
      return this.validations.$dirty && this.validations.$invalid;
    },
  },

  render() {
    return this.$scopedSlots.default({
      errors: this.errors,
      invalid: this.invalid,
    });
  },
};
</script>
