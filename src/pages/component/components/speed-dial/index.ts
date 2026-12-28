import css from "./styles.json";

export default {
  css,

  name: "Speed Dial",

  page: async () => (await import("./page.svelte")).default,

  scopes: {
    compatible: [
      "project",
      "jam",
    ],
    partial: "profile",
  },
  scopeAMPincompatible: true,

  disallowCommentSection: true,

  tags: [
    "hacky",
    "singular",
  ],

  input: [
  //   {
  //     name: "Button count",
  //     default: 6,
  //     type: {
  //       min: 3,
  //       max: 6,
  //     },

  //     var: "SPEED_DIAL_BTN_COUNT",
  //     hardcoded: true,
  //   },
    {
      name: "Button color",
      var: "speed-dial-col",
      default: "",
      type: "color",
    },
    {
      name: "B. Radius",
      var: "speed-dial-b-radius",
      default: "50%",
      type: "size",
      defaultFormat: "%",
    },
  ],

  compatibleOnInputs: [
    "speed-dial-col",
  ],

} satisfies ComponentData;
