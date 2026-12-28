import css from "./styles.json";

export default {
  css,

  name: "Dot Leader",

  page: async () => (await import("./page.svelte")).default,

  scopes: {
    compatible: [
      "project",
      "profile",
      "jam",
    ],
  },
  scopeAMPincompatible: true,

} satisfies ComponentData;
