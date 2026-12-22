export default {
  // Global page headers: https://go.nuxtjs.dev/config-head
  head: {
    title: "proyecto-universitario-front",
    htmlAttrs: {
      lang: "en",
    },
    meta: [
      { charset: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { hid: "description", name: "description", content: "" },
      { name: "format-detection", content: "telephone=no" },
    ],
    link: [{ rel: "icon", type: "image/x-icon", href: "/favicon.ico" }],
    script: [
      {
        src: "https://maps.googleapis.com/maps/api/js?key=AIzaSyA40-yYQQyCC1xqtOP1WRa31A9_gHmqNFw&libraries=places",
      },
    ],
  },

  // Global CSS: https://go.nuxtjs.dev/config-css
  css: ["@/assets/css/style.bundle.css", "@/assets/css/main.css"],

  generate: {
    fallback: true,
  },

  // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
  plugins: [
    "~/plugins/errors.js",
    "~/plugins/vuelidate.js",
    "~/plugins/chart.js",
    "~/plugins/axios.js",
    { src: "~/plugins/directives.js", ssr: false },
  ],

  // Auto import components: https://go.nuxtjs.dev/config-components
  components: true,

  // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
  buildModules: ["@nuxtjs/auth-next", "@nuxtjs/axios"],

  // Modules: https://go.nuxtjs.dev/config-modules
  modules: [
    // https://go.nuxtjs.dev/bootstrap
    "@nuxtjs/moment",
    "bootstrap-vue/nuxt",
    [
      "nuxt-gmaps",
      {
        key: "AIzaSyA40-yYQQyCC1xqtOP1WRa31A9_gHmqNFw",
        libraries: ["places"],
      },
    ],
  ],

  bootstrapVue: {
    bootstrapCSS: true,
    bootstrapVueCSS: true,
  },

  //auth: {
  //  strategies: {
  //    local: {
  //      token: {
  //        property: 'token',
  //        global: true,
  //      // required: true,
  //        type: 'Bearer'
  //      },
  //      user: {
  //        property: 'user'
  //      // autoFetch: true
  //      },
  //      endpoints: {
  //        login: { url: '/v1/auth/login', method: 'post' },
  //        logout: { url: '/v1/auth/logout', method: 'post' },
  //        user: { url: '/v1/users/profile', method: 'get' }
  //      }
  //    }
  //  }
  //},
  auth: {
    redirect: {
      login: "/login",
      logout: "/login",
      callback: "/login",
      home: "/",
    },
    strategies: {
      local: {
        token: {
          property: "token.accessToken",
          maxAge: 1800,
          type: "Bearer",
        },
        user: {
          property: false,
          autoFetch: true,
        },
        endpoints: {
          login: { url: "/v1/auth/login", method: "post" },
          user: { url: "/v1/users/profile", method: "get" },
        },
      },
    },
  },

  axios: {
    //proxy: true,
    baseurl: process.env.API_URL || "http://localhost:3000",
  },

  proxy: {
    "/v1/": process.env.API_URL || "http://localhost:3000",
  },

  env: {
    API_URL: process.env.API_URL,
    PORT: process.env.PORT,
    GOOGLE_MAPS_API_KEY: process.env.GOOGLE_MAPS_API_KEY,
  },

  // Build Configuration: https://go.nuxtjs.dev/config-build
  build: {},
};
