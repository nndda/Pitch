import css from "./styles.json";

export default {
  css,

  name: "Toggle",

  page: async () => (await import("./page.svelte")).default,

  scopes: {
    compatible: "project",
    partial: [
      "profile",
      "jam",
    ],
  },
  scopeAMPincompatible: true,

  tags: [
    "experimental",
    "singular",
  ],

} satisfies ComponentData;
