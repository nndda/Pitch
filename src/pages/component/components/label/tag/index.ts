import css from "./styles.json";

export default {
  css,

  name: "Tag",
  nameDisplay: "Label — Tag",

  page: async () => (await import("./page.svelte")).default,

  scopes: {
    compatible: [
      "project",
      "jam",
    ],
    partial: "profile",
  },

  sub: "Label",
  flavour: true,

} satisfies ComponentData;
