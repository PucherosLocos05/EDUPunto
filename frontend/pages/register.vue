<template>
  <div class="w-100" style="height: 100vh">
    <div class="d-flex flex-column flex-root h-100">
      <div class="d-flex flex-column flex-lg-row flex-column-fluid">
        <div
          class="d-flex flex-column flex-lg-row-fluid w-lg-50 p-10 order-2 order-lg-1"
        >
          <div class="d-flex flex-center flex-column flex-lg-row-fluid">
            <div class="w-lg-500px p-10">
              <div class="w-100">
                <alert-error v-if="errors" :error-msg="errors" />
              </div>
              <div class="text-center mb-11">
                <h1 class="text-dark fw-bolder mb-3">Registrate</h1>
              </div>
              <form @submit.prevent="register()" class="form w-100">
                <div class="row">
                  <div class="col-12 col-12 mb-4">
                    <form-group :validations="$v.form.name" class="form-group">
                      <div slot-scope="{ errors, invalid }">
                        <div>
                          <Input
                            type="text"
                            placeholder="Nombres"
                            v-model="form.name"
                            :is_invalid="$v.form.name.$error"
                            required
                          />
                        </div>
                        <small
                          class="form-text text-danger"
                          v-for="error in errors"
                          >{{ error }}</small
                        >
                      </div>
                    </form-group>
                  </div>

                  <div class="col-12 col-12 mb-4">
                    <form-group
                      :validations="$v.form.lastname"
                      class="form-group"
                    >
                      <div slot-scope="{ errors, invalid }">
                        <div>
                          <Input
                            type="text"
                            placeholder="Apellidos"
                            v-model="form.lastname"
                            :is_invalid="$v.form.lastname.$error"
                            required
                          />
                        </div>
                        <small
                          class="form-text text-danger"
                          v-for="error in errors"
                          >{{ error }}</small
                        >
                      </div>
                    </form-group>
                  </div>

                  <div class="col-12 col-12 mb-4">
                    <form-group
                      :validations="$v.form.username"
                      class="form-group"
                    >
                      <div slot-scope="{ errors, invalid }">
                        <div>
                          <Input
                            type="text"
                            placeholder="Nombre de usuario"
                            v-model="form.username"
                            :is_invalid="$v.form.username.$error"
                            error_description="Nombre de usuario es requirdo"
                            required
                          />
                        </div>
                        <small
                          class="form-text text-danger"
                          v-for="error in errors"
                          >{{ error }}</small
                        >
                      </div>
                    </form-group>
                  </div>
                  <div class="col-12 col-12 mb-4">
                    <form-group :validations="$v.form.email" class="form-group">
                      <div slot-scope="{ errors, invalid }">
                        <div>
                          <Input
                            type="text"
                            placeholder="Correo electronico"
                            v-model="form.email"
                            :is_invalid="$v.form.email.$error"
                            error_description="Email es requirdo"
                            required
                          />
                        </div>
                        <small
                          class="form-text text-danger"
                          v-for="error in errors"
                          >{{ error }}</small
                        >
                      </div>
                    </form-group>
                  </div>
                  <div class="col-12 col-12 mb-4">
                    <form-group
                      :validations="$v.form.password"
                      class="form-group"
                    >
                      <div slot-scope="{ errors, invalid }">
                        <div>
                          <Input
                            type="password"
                            placeholder="Contraseña"
                            v-model="form.password"
                            :is_invalid="$v.form.password.$error"
                            error_description="Contraseña es requirdo"
                            required
                          />
                        </div>
                        <small
                          class="form-text text-danger"
                          v-for="error in errors"
                          >{{ error }}</small
                        >
                      </div>
                    </form-group>
                  </div>
                  <div class="col-12 col-12 mb-4">
                    <form-group
                      :validations="$v.form.password_confirmation"
                      class="form-group"
                    >
                      <div slot-scope="{ errors, invalid }">
                        <div>
                          <Input
                            type="password"
                            placeholder="Repita contraseña"
                            v-model="form.password_confirmation"
                            :is_invalid="$v.form.password_confirmation.$error"
                            error_description="Confirmar contraseña no coincide"
                            required
                          />
                        </div>
                        <small
                          class="form-text text-danger"
                          v-for="error in errors"
                          >{{ error }}</small
                        >
                      </div>
                    </form-group>
                  </div>
                </div>
                <div class="d-flex justify-content-center mb-4">
                  <Button
                    size="lg"
                    type="submit"
                    :loading="loading"
                    :disabled="loading"
                  >
                    Registrarse
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
        <div
          class="d-flex flex-lg-row-fluid w-lg-50 bgi-size-cover bgi-position-center order-1 order-lg-2"
          style="background-image: url(/img/auth-bg.png)"
        >
          <div
            class="d-flex flex-column flex-center py-7 py-lg-15 px-5 px-md-15 w-100"
          >
            <img
              class="d-none d-lg-block mx-auto mb-10 mb-lg-20"
              src="/img/logo.png"
              style="width: 40%"
              alt=""
            />
            <h1
              class="d-none d-lg-block text-white fs-2qx fw-bolder text-center mb-7"
            >
              Bienvenido a EduPunto
            </h1>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { required, sameAs, minLength, between } from "vuelidate/lib/validators";

export default {
  head() {
    return {
      title: "EduPunto",
    };
  },
  data() {
    return {
      loading: false,
      errors: "",
      form: {
        name: "",
        lastname: "",
        username: "",
        email: "",
        password: "",
        password_confirmation: "",
        role: "alumno",
      },
    };
  },
  validations: {
    form: {
      name: { required: (value) => !!value, minLength: minLength(6) },
      lastname: { required: (value) => !!value, minLength: minLength(6) },
      username: { required: (value) => !!value, minLength: minLength(6) },
      email: {
        required: (value) => !!value,
        email: (value) =>
          /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value),
      },
      password: {
        required: (value) => !!value,
        minLength: minLength(6),
      },
      password_confirmation: {
        required: (value) => !!value,
        sameAsPassword: sameAs("password"),
      },
    },
  },
  methods: {
    async register() {
      this.$v.$touch();
      if (this.$v.$error) {
        return;
      }

      this.errors = "";
      this.loading = true;
      try {
        const response = await this.$store.dispatch("user/create", this.form);
        this.$router.push("/login");
      } catch (err) {
        this.errors = err;
        this.loading = false;
        console.log(err);
      }
    },
  },
};
</script>
