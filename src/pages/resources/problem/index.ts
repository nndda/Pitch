export default {

  title: "Having Problem??",
  icon: "fa-solid fa-bug",

  content: async () => (await import("./page.svelte")).default,

} as PageData;
