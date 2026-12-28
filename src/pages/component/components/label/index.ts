import css from "./styles.json";

export default {
  css,

  name: "Label",

  page: async () => (await import("./page.svelte")).default,

  scopes: {
    compatible: [
      "project",
      "jam",
    ],
    partial: "profile",
  },

} satisfies ComponentData;
