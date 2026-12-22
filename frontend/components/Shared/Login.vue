<template>
  <div class="w-100" style="height: 100vh">
    <div class="d-flex flex-column flex-root h-100">
      <div class="d-flex flex-column flex-lg-row flex-column-fluid">
        <div
          class="d-flex flex-column flex-lg-row-fluid w-lg-50 p-10 order-2 order-lg-1"
        >
          <div class="d-flex flex-center flex-column flex-lg-row-fluid">
            <div class="w-lg-500px p-10">
              <form
                class="form w-100 fv-plugins-bootstrap5 fv-plugins-framework"
                @submit.prevent="userLogin()"
              >
                <div class="w-100">
                  <alert-error v-if="errors" :error-msg="errors" />
                </div>
                <div class="text-center mb-11">
                  <h1 class="text-dark fw-bolder mb-3">Inicia sesión</h1>
                </div>

                <div class="fv-row mb-3">
                  <form-group :validations="$v.login.email" class="form-group">
                    <div slot-scope="{ errors, invalid }">
                      <div>
                        <Input
                          placeholder="Email"
                          v-model="login.email"
                          :is_invalid="$v.login.email.$error"
                          error_description="El correo es requerido"
                          required
                          class="border"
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
                <div class="fv-row mb-3">
                  <form-group
                    :validations="$v.login.password"
                    class="form-group"
                  >
                    <div slot-scope="{ errors, invalid }">
                      <div>
                        <Input
                          type="password"
                          placeholder="Contraseña"
                          v-model="login.password"
                          :is_invalid="$v.login.password.$error"
                          error_description="La contraseña es requerida"
                          class="border"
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
                <div class="d-flex justify-content-center mb-4">
                  <Button
                    size="lg"
                    type="submit"
                    :loading="loading"
                    :disabled="loading"
                  >
                    Iniciar sesión
                  </Button>
                </div>

                <div class="text-gray-500 text-center fw-semibold fs-6">
                  ¿No tienes cuenta?
                  <NuxtLink to="/register" class="link-primary"
                    >Pulsa aquí para registrarte</NuxtLink
                  >
                </div>
                <div></div>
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
            <a href="#" class="mb-0 mb-lg-12">
              <img alt="Logo" src="#" class="h-60px h-lg-75px" />
            </a>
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
import { required, minLength, between } from "vuelidate/lib/validators";

export default {
  head() {
    return {
      title: "EduPunto",
    };
  },
  data() {
    return {
      errors: "",
      loading: false,
      login: {
        email: "",
        password: "",
      },
    };
  },
  validations: {
    login: {
      email: {
        required: (value) => !!value,
        email: (value) =>
          /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value),
      },
      password: {
        required: (value) => !!value,
        minLength: minLength(6),
      },
    },
  },
  methods: {
    async userLogin() {
      this.$v.$touch();
      if (this.$v.$error) {
        return;
      }
      try {
        this.loading = true;
        let response = await this.$auth.loginWith("local", {
          data: this.login,
        });
        this.$router.push("/home");
      } catch (err) {
        this.loading = false;
        this.errors = err;
        if (err.response.status == 429) {
          this.errors =
            "Llegaste al limite de intentos de incio de sesión, por favor intentalo de nuevo en 1 minuto.";
        }
        console.log(err);
      }
    },
  },
};
</script>
