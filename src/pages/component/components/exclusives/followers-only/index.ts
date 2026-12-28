import css from "./styles.json";

export default {
  css,

  name: "Followers-Only",
  nameDisplay: "Exclusives — Followers-Only",

  page: async () => (await import("./page.svelte")).default,

  scopes: {
    only: "project",
  },
  scopeAMPincompatible: true,

  tags: [
    "experimental",
  ],

  sub: "Exclusives",

} satisfies ComponentData;
