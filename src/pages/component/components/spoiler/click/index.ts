import css from "./styles.json";

export default {
  css,

  name: "On Click",
  nameDisplay: "Spoiler — On Click",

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
    "hacky",
  ],

  sub: "Spoiler",

} satisfies ComponentData;
