<script lang="ts">
  import { Dexie } from "dexie";
  import { project, projectUpdate } from "@db";

  // NOTE: still figuring out this for the below
  // type SettingsKey = keyof ProjectsDB["app"]["settings"]
  // NOTE: there has to be a better way.
  // current implementation can only have one-level of nested item :/
  interface SettingsData {
    [cat: string]: {
      [item: string]: SettingsItem | {
        [itemSub: string]: SettingsItem,
      },
    },
  }

  interface SettingsItem {
    name: string,
    type?: "boolean" | "string" | "number",
    desc?: string,
  }

  const
    settingsData: SettingsData = {
      css: {
        minify: {
          name: "Minify output",
          desc: "Minify the CSS output, reducing its size, at the cost of readability.",
        },

        isolateCommentSection: {
          name: "Isolate comment section",
          desc: "<b>Project pages only.</b> Disallow comment section from using the CSS components.",
        },
      },

      app: {
        autoCopy: {
          name: "Auto-copy",
          desc: "Copy the CSS, every time a component gets added/removed.",
        },
        showHomeTips: {
          name: "Show tips",
          desc: "Show tips box on the home page.",
        },

        sidebar: {
          showScopeColor: {
            name: "Color the component list item based on their scopes",
            desc: `Components that are partially compatible with the current scope will be colored yellow.<br> And components that are not compatible at all will be colored red.`
          },
          showPlzzz: {
            name: "Show 👉👈 decoration",
          },
          showSelectedCount: {
            name: "Show selected component count",
          },
          categoryActionOnHover: {
            name: "Show category actions on hover",
            desc: `Actions on the category heading, such as expanding/collapsing or selecting/deselecting will be shown when hovered instead.`,
          },
          showFavedBadge: {
            name: "Always show component's favourite badge",
          },
          showWipComps: {
            name: "Show WIP components"
          },
          showWipPages: {
            name: "Show WIP pages",
          },
        },

        componentPage: {
          alwaysShowCompatibleScopeBadge: {
            name: "Always show compatible badge",
          },
        },
      },
    }

  , nameMap: RecordString = {
      css: "CSS",
      app: "Pitch App",
      sidebar: "Sidebar",
      componentPage: "Component Page",
    }
  ;
</script>

<style lang="scss">
  @use "../styles/variables" as *;

  #settings-form {
    margin-top: 2em;
    display: flex;
    flex-direction: column;
    gap:2em;
  }

  fieldset.group {
    border-color: $border-col;
    border-radius: 6px;
  }

  .group {
    display: flex;
    flex-direction: column;
    gap: 1.75em;
    padding: 2em;

    & legend {
      & > h2, & > h3 {
        margin-block: 0;
        font-size: 1.75em;
      }
    }

    & > legend {
      color: $accent;
      font-family: Ubuntu;
      letter-spacing: .05em;
    }

    & > .group {
      & label {
        font-size: 1.1em;
        font-weight: 400;
      }
    }
  }

  .input-group {
    display: flex;
    flex-direction: column;

    & > label {
      font-size: 1.2em;
      font-weight: bold;
      font-family: Ubuntu;

      & > i {
        margin-right: .5em;
      }

      &:hover {
        text-decoration: underline;
      }
    }

    & > p {
      margin-left: 2em;
      margin-bottom: 0;
    }

    &.disabled {
      & label, p {
        opacity: .5;
      }

      & label {
        cursor: not-allowed;
      }
    }
  }
</style>

{const settingsObj = $derived($project?.app.settings)}

{#if settingsObj}

{#snippet Item(
  id: string,
  itemData: SettingsItem | {
    [itemSub: string]: SettingsItem,
  },
)}
  <!-- TODO: the conditional would be kinda useless when other types gets added -->
  {#if itemData.type === "boolean" || !itemData.type}
    {const inputName = $derived(itemData.name)}
    {const isDisabled = $derived(
      // vile

        inputName === "Auto-copy"
      ? $project?.app.settings.css.minify

      : inputName === "Minify output"
      ? $project?.app.settings.app.autoCopy

      : inputName === "Isolate comment section"
      ? $project?.scope !== "project"

      : false
    )}


    <div class={[
      "input-group",
      {
        disabled: isDisabled,
      },
    ]}>

      <label class="checkbox" for={id}>
        <input
          type="checkbox"
          id={id}

          checked={Dexie.getByKeyPath(settingsObj, id)}

          disabled={isDisabled}

          onchange={async ev => {
            // @ts-ignore
            await projectUpdate({ ["app.settings." + id]: ev.currentTarget.checked });
          }}
        />
        <i class="fa-regular fa-circle checked-not"></i>
        <i class="fa-solid fa-circle-check checked"></i>
        {@html inputName}
        <!-- <code><small>{id}</small></code> -->
      </label>

      {#if itemData.desc}
        <p>{@html itemData.desc}</p>
      {/if}
    </div>
  {/if}
{/snippet}

<form
  id="settings-form"
  onsubmit={ev => {
    ev.preventDefault();
  }}
>

  {#each Object.keys(settingsData) as cat}
    <fieldset class="group">
      <legend>
        <h2 data-toc>
          {nameMap[cat]}
        </h2>
      </legend>

      {#each Object.keys(settingsData[cat]) as item}
        {const itemData = $derived(settingsData[cat][item])}

        {#if itemData.name}
          {@render Item(`${cat}.${item}`, itemData)}
        {:else}
          <fieldset class="group">
            <legend>
              <h3 data-toc>
                {nameMap[item]}
              </h3>
            </legend>

            {#each Object.keys(itemData) as itemSub}
              {@render Item(`${cat}.${item}.${itemSub}`, (itemData as { [itemSub: string]: SettingsItem} )[itemSub])}
            {/each}
          </fieldset>
        {/if}
      {/each}
    </fieldset>
  {/each}
</form>
{/if}
