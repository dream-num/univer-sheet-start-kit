/// <reference types="vite/client" />
/// <reference types="@univerjs/vite-plugin/types" />

import type { FUniver } from "@univerjs/presets";
import type { Univer } from "@univerjs/presets";

declare global {
  interface Window {
    univer?: Univer;
    univerAPI?: FUniver;
  }
}
