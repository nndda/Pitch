import css from "./styles.json";

export default {
  css,

  name: "Text Divider",

  page: async () => (await import("./page.svelte")).default,

  scopes: {
    compatible: [
      "project",
      "profile",
      "jam",
    ],
  },

} satisfies ComponentData;
