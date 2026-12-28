import css from "./styles.json";

export default {
  css,

  name: "Tree List",

  page: async () => (await import("./page.svelte")).default,

  scopes: {
    compatible: [
      "project",
      "profile",
      "jam",
    ],
  },

  sub: "List",

} satisfies ComponentData;
