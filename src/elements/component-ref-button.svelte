<script lang="ts">
  import { compDataFlatLookup } from "@runtime";
  import { project } from "@db";

  const
    {
      comp,
      withCheckbox,
      asLink,
    }: {
      comp: string,
      withCheckbox?: true,
      asLink?: true,
    } = $props()

    // svelte-ignore state_referenced_locally
  , compData = compDataFlatLookup[comp]
  ;
</script>

<style lang="scss">
  @use "../styles/variables" as *;
  @use "sass:color";

  .group {
    display: inline-flex;
    gap: .15em;
    padding-bottom: .5em;
    margin-inline: .25em;
    opacity: .9;

    &:hover {
      opacity: 1;
    }

    & .fa-regular, & .fa-solid {
      font-size: 1.25em;
    }

    & > button {
      &:hover {
        text-decoration: underline 1px solid color.mix($text-col, transparent, 60%);
      }
    }
  }
</style>

<div class="group">

  {#if withCheckbox && compData}
    <label
      class="checkbox custom-tip"
    >
      <input
        type="checkbox"

        onchange={async ev => {
          await compData.api?.toggleInclude(ev.currentTarget.checked);
        }}

        checked={
          $project?.components[compData.id.cat][compData.id.comp]
        }
      />
      <i class="fa-regular fa-plus-square checked-not"></i>
      <i class="fa-solid fa-square-check"></i>
      <span class="custom-tip-content">
        add component
      </span>
    </label>
  {/if}

  <button
    class={{ "no-style": asLink }}
    onclick={() => {
      (
        compData.li.querySelector(`label input[name="page-view"]`) as HTMLElement
      ).click();
    }}
  >
    {comp}
  </button>

</div>
