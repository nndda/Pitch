import css from "./styles.json";

export default {
  css,

  name: "Drop Cap",

  page: async () => (await import("./page.svelte")).default,

  scopes: {
    compatible: [
      "project",
      "profile",
      "jam",
    ],
  },

} as ComponentData;
