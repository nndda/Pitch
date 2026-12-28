import css from "./styles.json";

export default {
  css,

  name: "Image Comparison",

  page: async () => (await import("./page.svelte")).default,

  scopes: {
    compatible: [
      "project",
      "jam",
    ],
    partial: "profile",
  },

  tags: [
    "hacky",
  ],

} satisfies ComponentData;
