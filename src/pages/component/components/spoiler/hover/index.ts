import css from "./styles.json";

export default {
  css,

  name: "On Hover",
  nameDisplay: "Spoiler — On Hover",

  page: async () => (await import("./page.svelte")).default,

  scopes: {
    compatible: [
      "project",
      "profile",
      "jam",
    ],
  },
  scopeAMPincompatible: true,

  sub: "Spoiler",

} satisfies ComponentData;
