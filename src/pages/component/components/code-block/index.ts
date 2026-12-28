import css from "./styles.json";

export default {
  css,

  name: "Code Block",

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
  scopeAMPincompatible: true,

  tags: [
    "experimental",
  ],

} satisfies ComponentData;
