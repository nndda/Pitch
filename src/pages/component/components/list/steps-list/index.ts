import css from "./styles.json";

export default {
  css,

  name: "Steps List",

  page: async () => (await import("./page.svelte")).default,

  scopes: {
    compatible: [
      "project",
      "jam",
    ],
    partial: [
      "profile",
    ],
  },

  sub: "List",

} satisfies ComponentData;
