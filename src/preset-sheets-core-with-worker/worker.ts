import UniverPresetSheetsCoreEnUs from "@univerjs/preset-sheets-core/locales/en-US";
import { UniverSheetsCoreWorkerPreset } from "@univerjs/preset-sheets-core/worker";
import UniverPresetSheetsFilterEnUs from "@univerjs/preset-sheets-filter/locales/en-US";
import { UniverSheetsFilterWorkerPreset } from "@univerjs/preset-sheets-filter/worker";
import { createUniver, LocaleType, mergeLocales } from "@univerjs/presets";

createUniver({
  locale: LocaleType.EN_US,
  locales: {
    [LocaleType.EN_US]: mergeLocales(UniverPresetSheetsCoreEnUs, UniverPresetSheetsFilterEnUs),
  },
  presets: [UniverSheetsCoreWorkerPreset(), UniverSheetsFilterWorkerPreset()],
});
