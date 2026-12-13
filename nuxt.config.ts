// https://nuxt.com/docs/api/configuration/nuxt-config
const graphqlHost = process.env.GQL_HOST?.trim();

export default defineNuxtConfig({
  compatibilityDate: "2024-04-03",
  devtools: { enabled: true },
  hooks: {
    ready(nuxt) {
      if (!nuxt.options.dev && !nuxt.options._prepare && !graphqlHost) {
        throw new Error(
          "GQL_HOST is required for production builds. Set it to your backend's public GraphQL URL (https://your-api.example.com/graphql) in the Vercel project's environment variables, then redeploy."
        );
      }
    },
  },
  modules: [
    "@nuxt/icon",
    "@pinia/nuxt",
    "@nuxt/eslint",
    "@vueuse/nuxt",
    "nuxt-echarts",
    "nuxt-graphql-client",
    "@nuxt/test-utils",
  ],
  runtimeConfig: {
    public: {
      "graphql-client": {
        tokenStorage: {
          mode: "localStorage",
        },
        clients: {
          default: {
            host: graphqlHost || "http://localhost:3002/graphql",
            // Generate the client without requiring a running backend during builds.
            schema: "./backend/schema.gql",
          },
        },
      },
      apiUrl: process.env.API_URL,
      frontendUrl: process.env.FRONTEND_URL,
    },
  },
  css: [
    "./assets/style/main.scss",
    "./assets/style/animations.scss",
    "./assets/style/design-system.scss",
  ],
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          api: "modern",
          additionalData: '@use "./assets/style/variables.scss" as *;',
        },
      },
    },
  },
});
