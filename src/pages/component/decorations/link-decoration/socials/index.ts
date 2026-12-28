import css from "./styles.json";

export default {
  css,

  name: "Socials",
  nameDisplay: "Link Decoration — Socials",

  page: async () => (await import("./page.svelte")).default,

  scopes: {
    compatible: [
      "project",
      "profile",
      "jam",
    ],
  },

  sub: "Link Decoration",

} as ComponentData;
