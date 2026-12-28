import type { Component } from "svelte";

declare global {

  module "*.svelte?css-sample" {
    const value: Component;
    export default value;
  }

  module "not-a-toast";

  type RecordString = Record<string, string>;
  type RecordBoolean = Record<string, boolean>;
  type RecordNumber = Record<string, number>;
  type RecordUserInput = Record<string, ComponentUserInputValue>;

  type RecordUserPreviewCodes = Record<string, { html: string, css: string, }>;

}

export {};
