import type { Plugin } from "vite";

import { dirname, join, resolve } from "path";
import { readFileSync, writeFileSync, existsSync } from "fs";
import fg from "fast-glob";
import dedent from "dedent";
import postcss from "postcss";

import "../dev/generate-comp-samples";

const
  root = resolve(import.meta.dirname, "../../")

, cssGlob = fg.globSync(resolve(root, "./src/pages/component/**/*/styles.css"))
, pageGlob = fg.globSync(resolve(root, "./src/pages/component/**/*/page.docs.svelte"))

, reCSSCompsSrc = /src\/pages\/component\/(components|decorations|tweaks)\/.+\.css$/
, reCSSTag = /^<\/style>$/gm
;

function cssAtRules(css: string, mode: "strip"): string;
function cssAtRules(css: string, mode: "get"): CSSAtRulesParsed;
function cssAtRules(css: string): CSSAtRulesParsed;
function cssAtRules(
  css: string,
  mode: "get" | "strip" = "get",
): string | CSSAtRulesParsed {
  const
    keyframes: string[] = []
  , fontface: string[] = []
  , root = postcss.parse(css, { from: undefined, })
  ;

  root.walkAtRules(atrule => {
    if (mode === "get") {
      if (atrule.name === "keyframes") {

        keyframes.push(atrule.toString());

      } else if (atrule.name === "font-face") {

        fontface.push(atrule.toString());

      }
    } else if (mode === "strip") {
      if (
        atrule.name === "keyframes" ||
        atrule.name === "font-face"
      ) {
        atrule.remove();
      }
    }
  });

  return mode === "get" ? {
    keyframes,
    fontface,
  } : root.toString();
}

function compileComponentCSS(path: string) {
  const
    css = readFileSync(path, "utf8")
  ;

  writeFileSync(
    join(resolve(path, dirname(path)), "styles.json"),
    JSON.stringify(
      {
        codes: cssAtRules(css, "strip"),
        ... cssAtRules(css),
      },
    ),
  );
}

cssGlob.forEach(compileComponentCSS);

// NOTE: AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA

pageGlob.forEach(path => {
  const
    samplePage = join(dirname(path), "page.examples.svelte")
  , hasSamplesPage = existsSync(samplePage) && readFileSync(samplePage, "utf8").trim() !== ""
  ;

  writeFileSync(
    join(dirname(path), "page.svelte"),
    `
      <script lang="ts">
        const {
          data,
        }: {
          data: ComponentData
        } = $props();
        import { ComponentPage } from "@elements";

        import Docs from "./page.docs.svelte";
        ${hasSamplesPage ? 'import Examples from "./page.examples.svelte";' : ""}
      </script>

      <ComponentPage
        data={data}

        PageDocumentation={Docs}
        PageExamples={
          ${hasSamplesPage ? 'Examples' : "null"}
        }
      />
    `,
    "utf-8",
  );
});

export default {
  name: "pitch-css-component",
  enforce: "pre",

  configureServer(server) {
    server.watcher
      .add(cssGlob)
      .on("change", path => {
        if (reCSSCompsSrc.test(path)) {
          console.log(`Pitch: ${path} changed, recompiling...`);

          compileComponentCSS(path);
        }
      })
    ;

    // TODO: watch examples so that the server doesn't need to be restarted to generate the components' samples
    // server.watcher
    //   .add(
    //     ????
    //   )
    //   .on("unlink", generateSampleBarrelExport)
    //   .on("add", generateSampleBarrelExport)
    // ;
  },

  transform(source, id) {
    const
      isSample = id.endsWith("?css-sample")
    ;

    if ( !isSample ) { return; }

    const
      reRes = reCSSTag.exec(source)
    , src = source.split(reCSSTag, 2)

    , isSpeedDial = source.includes("custom-speed-dial")
    ;

    return {
      code: `
        <script lang="ts">
          import { CodeEditor } from "@elements";
        </script>

        <CodeEditor
          html={\`${(reRes ? src[1] : source).trim()}\`}

          ${reRes ? `css={\`${dedent(src[0].replace("<style>", ""))}\`}` : ""}

          ${isSpeedDial ? `
            viewStyling={\`
              position: relative;
              min-height: 250px;
            \`}
          ` : ""}
        />
      `
    };
  },

} as Plugin;
