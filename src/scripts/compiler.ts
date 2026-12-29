import { runtimeData } from "@runtime";
import { getProject } from "@db";
import { toast } from "@utils";

const
  itchVars = `#wrapper {
  --b: var(--itchio_bg_color);
  --b2: var(--itchio_bg2_color);
  --b2s: var(--itchio_bg2_sub);
  --t: var(--itchio_text_color);
  --l: var(--itchio_link_color);
  --br: var(--itchio_border_color);
  --btn: var(--itchio_button_color);
  --btn_f: var(--itchio_button_fg_color);
  --btn_s: var(--itchio_button_shadow_color);
}\n`
, atrulesK = ["keyframes", "fontface"] as (keyof CSSAtRulesParsed)[]
;

export async function compile(): Promise<string> {
  const
    project = (await getProject())

  , inputsProps = project?.inputs!
  , isProject = project?.scope === "project"

  , cssComponents: string[] = []
  , minify = project?.app.settings.css.minify

  , inputStyleProps: string[] = []
  , inputStyleIncludes: string[] = []

  , cssComponentsNC: string[] = []
  , settingNoCommentSection = project?.app.settings.css.isolateCommentSection

  , selectedComponents: ComponentRuntimeItem[] = []

    // NOTE: font-faces & keyframes iter
    // Since these needs to be at top-level
  , atrules: CSSAtRulesParsed = {
      fontface: ["\n/* Aggregated font-faces */"],
      keyframes: ["\n/* Aggregated keyframes */"],
    }
  ;

  // Filter the selected components
  for (const catId in runtimeData) {
    const
      compCatData = runtimeData[catId].components
    ;

    for (const compId in compCatData) {
      if (compCatData[compId].type === "item") {
        const
          compData = compCatData[compId] as ComponentRuntimeItem
        ;

        if (compData.chkBox!.checked) {
          selectedComponents.push(compData);
        }
      }
    }
  }

  for (const comp of selectedComponents) {
    const
      manifest = comp.manifest
    , css = manifest.css
    , input = comp.manifest.input
    ;

    // De-dupe same @font-faces and @keyframes
    // TODO: maybe use something based on the font-family/keyframe name,
    // instead of the whole at-rule string?
    for (const atrule of atrulesK) {
      const str = css[atrule].join("\n\n");

      if (!atrules[atrule].includes(str)) {
        atrules[atrule].push(str);
      }
    }

    if (input) {
      for (const inputItem of input) {
        if ("type" in inputItem) {
          inputStyleIncludes.push(inputItem.var);
        }
      }
    }

    (
      (
        isProject && (
          settingNoCommentSection || manifest.disallowCommentSection
        )
      )
        ? cssComponentsNC
        : cssComponents
    ).push(
      "/*\n    " + (manifest.nameDisplay ?? manifest.name) + "\n*/\n"
        + css.codes
    );
  }

  if (Object.keys(inputsProps).length > 0) {
    for (const prop of inputStyleIncludes) {
      if (prop in inputsProps) {
        inputStyleProps.push(`  --${prop}: ${inputsProps[prop]};`);
      }
    }
  }

  if (atrules.keyframes.length === 1) {
    atrules.keyframes.length = 0;
  }

  if (atrules.fontface.length === 1) {
    atrules.fontface.length = 0;
  }

  const output = [

    `/*! Pitch-v${VERSION} @${COMMIT_HASH} */`,
    itchVars,

    ... atrules.fontface,
    ... atrules.keyframes,

    ... (
      inputStyleProps.length > 0
        ? [ ":root {", ... inputStyleProps, "}" ]
        : ""
    ),

    ... (
      cssComponentsNC.length > 0
        ? [
          `.column.left_col > .formatted_description {`,
            cssComponentsNC
              .map(n => {
                return n
                  .split("\n")
                  .map(m => "  " + m)
                  .join("\n")
                ;
              })
              .join("\n"),
          `}`,
        ] : []
    ),

    ... cssComponents,

  ].join("\n");

  if (minify) {
    toast("Minifying your CSS...");
    const
      postcss = (await import("postcss")).default
    , cssnano = (await import("cssnano")).default
    ;

    return postcss([cssnano()]).process(output).css;
  }

  return output;
}
