import css from "./styles.json";

export default {
  css,

  name: "Tooltip",

  page: async () => (await import("./page.svelte")).default,

  scopes: {
    compatible: "project",
    partial: [
      "profile",
      "jam",
    ],
  },
  scopeAMPincompatible: true,

} satisfies ComponentData;
