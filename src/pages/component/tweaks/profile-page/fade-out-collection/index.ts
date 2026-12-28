import css from "./styles.json";

export default {
  css,

  name: "Fade Out Collection",

  page: async () => (await import("./page.svelte")).default,

  scopes: {
    only: "profile",
  },

  sub: "Profile Page"

} as ComponentData;
