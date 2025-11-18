// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  app: {
    head: {
      title: "Frontend Mentor | Todo App",
      htmlAttrs: { lang: "en" },
      link: [{ rel: "icon", type: "image/png", href: "/favicon.png" }],
    },
  },

  css: ["./app/assets/css/main.css"],

  vite: {
    plugins: [tailwindcss()],
  },

  modules: [
    "nuxt-svgo",
    "@pinia/nuxt",
    "@nuxtjs/color-mode",
  ],
  svgo: {
    autoImportPath: "./assets/images/",
    componentPrefix: "icon",
  },
});
