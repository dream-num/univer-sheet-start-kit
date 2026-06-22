import { UniverSheetsAdvancedPreset } from "@univerjs/preset-sheets-advanced";
import UniverPresetSheetsAdvancedEnUs from "@univerjs/preset-sheets-advanced/locales/en-US";
import { UniverSheetsCollaborationPreset } from "@univerjs/preset-sheets-collaboration";
import UniverPresetSheetsCollaborationEnUs from "@univerjs/preset-sheets-collaboration/locales/en-US";
import { UniverSheetsConditionalFormattingPreset } from "@univerjs/preset-sheets-conditional-formatting";
import UniverPresetSheetsConditionalFormattingEnUs from "@univerjs/preset-sheets-conditional-formatting/locales/en-US";
import { UniverSheetsCorePreset } from "@univerjs/preset-sheets-core";
import UniverPresetSheetsCoreEnUs from "@univerjs/preset-sheets-core/locales/en-US";
import { UniverSheetsDataValidationPreset } from "@univerjs/preset-sheets-data-validation";
import UniverPresetSheetsDataValidationEnUs from "@univerjs/preset-sheets-data-validation/locales/en-US";
import { UniverSheetsDrawingPreset } from "@univerjs/preset-sheets-drawing";
import UniverPresetSheetsDrawingEnUs from "@univerjs/preset-sheets-drawing/locales/en-US";
import { UniverSheetsFilterPreset } from "@univerjs/preset-sheets-filter";
import UniverPresetSheetsFilterEnUs from "@univerjs/preset-sheets-filter/locales/en-US";
import { UniverSheetsFindReplacePreset } from "@univerjs/preset-sheets-find-replace";
import UniverPresetSheetsFindReplaceEnUs from "@univerjs/preset-sheets-find-replace/locales/en-US";
import { UniverSheetsHyperLinkPreset } from "@univerjs/preset-sheets-hyper-link";
import UniverPresetSheetsHyperLinkEnUs from "@univerjs/preset-sheets-hyper-link/locales/en-US";
import { UniverSheetsNotePreset } from "@univerjs/preset-sheets-note";
import UniverPresetSheetsNoteEnUs from "@univerjs/preset-sheets-note/locales/en-US";
import { UniverSheetsSortPreset } from "@univerjs/preset-sheets-sort";
import UniverPresetSheetsSortEnUs from "@univerjs/preset-sheets-sort/locales/en-US";
import { UniverSheetsTablePreset } from "@univerjs/preset-sheets-table";
import UniverPresetSheetsTableEnUs from "@univerjs/preset-sheets-table/locales/en-US";
import { UniverSheetsThreadCommentPreset } from "@univerjs/preset-sheets-thread-comment";
import UniverPresetSheetsThreadCommentEnUs from "@univerjs/preset-sheets-thread-comment/locales/en-US";
import {
  createUniver,
  defaultTheme,
  LocaleType,
  LogLevel,
  mergeLocales,
  UniverInstanceType,
} from "@univerjs/presets";
import "../style.css";
import "@univerjs/preset-sheets-core/lib/index.css";
import "@univerjs/preset-sheets-drawing/lib/index.css";
import "@univerjs/preset-sheets-conditional-formatting/lib/index.css";
import "@univerjs/preset-sheets-data-validation/lib/index.css";
import "@univerjs/preset-sheets-filter/lib/index.css";
import "@univerjs/preset-sheets-find-replace/lib/index.css";
import "@univerjs/preset-sheets-hyper-link/lib/index.css";
import "@univerjs/preset-sheets-note/lib/index.css";
import "@univerjs/preset-sheets-sort/lib/index.css";
import "@univerjs/preset-sheets-table/lib/index.css";
import "@univerjs/preset-sheets-thread-comment/lib/index.css";
import "@univerjs/preset-sheets-advanced/lib/index.css";
import "@univerjs/preset-sheets-collaboration/lib/index.css";

const workerURL = new Worker(new URL("./worker.ts", import.meta.url), { type: "module" });

const { univer, univerAPI } = createUniver({
  locale: LocaleType.EN_US,
  locales: {
    [LocaleType.EN_US]: mergeLocales(
      UniverPresetSheetsCoreEnUs,
      UniverPresetSheetsDrawingEnUs,
      UniverPresetSheetsConditionalFormattingEnUs,
      UniverPresetSheetsDataValidationEnUs,
      UniverPresetSheetsFilterEnUs,
      UniverPresetSheetsFindReplaceEnUs,
      UniverPresetSheetsHyperLinkEnUs,
      UniverPresetSheetsNoteEnUs,
      UniverPresetSheetsSortEnUs,
      UniverPresetSheetsTableEnUs,
      UniverPresetSheetsThreadCommentEnUs,
      UniverPresetSheetsAdvancedEnUs,
      UniverPresetSheetsCollaborationEnUs,
    ),
  },
  collaboration: true,
  logLevel: LogLevel.VERBOSE,
  theme: defaultTheme,
  presets: [
    UniverSheetsCorePreset({
      container: "app",
      workerURL,
    }),
    UniverSheetsDrawingPreset({
      collaboration: true,
    }),
    UniverSheetsConditionalFormattingPreset(),
    UniverSheetsDataValidationPreset(),
    UniverSheetsFilterPreset({
      enableSyncSwitch: true,
    }),
    UniverSheetsFindReplacePreset(),
    UniverSheetsHyperLinkPreset(),
    UniverSheetsNotePreset(),
    UniverSheetsSortPreset(),
    UniverSheetsTablePreset(),
    UniverSheetsThreadCommentPreset(),
    UniverSheetsAdvancedPreset({
      useWorker: true,
      // eslint-disable-next-line node/prefer-global/process
      license: process.env.UNIVER_CLIENT_LICENSE,
    }),
    UniverSheetsCollaborationPreset({
      historyWorkerURL: new Worker(new URL("./worker.ts", import.meta.url), { type: "module" }),
    }),
  ],
});

window.univer = univer;
window.univerAPI = univerAPI;

const url = new URL(window.location.href);
const unit = url.searchParams.get("unit");
if (!unit) {
  fetch("/universer-api/snapshot/2/unit/-/create", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      type: UniverInstanceType.UNIVER_SHEET,
      name: "New Sheet By Univer",
      creator: "user",
    }),
  })
    .then((response) => {
      if (!response.ok) throw new Error("Failed to create new sheet");

      return response.json();
    })
    .then((data) => {
      if (!data.unitID) throw new Error("create unit failed");

      url.searchParams.set("unit", data.unitID);
      url.searchParams.set("type", String(UniverInstanceType.UNIVER_SHEET));
      window.location.href = url.toString();
    })
    .catch((error) => {
      console.error(error);
    });
}
