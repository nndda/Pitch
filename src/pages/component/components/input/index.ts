import css from "./styles.json";

export default {
  css,

  name: "Input",

  page: async () => (await import("./page.svelte")).default,

  scopes: {
    compatible: "project",
    none: [
      "profile",
      "jam",
    ],
  },

} satisfies ComponentData;
