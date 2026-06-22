import UniverPresetSheetsAdvancedEnUs from "@univerjs/preset-sheets-advanced/locales/en-US";
import { UniverSheetsAdvancedWorkerPreset } from "@univerjs/preset-sheets-advanced/worker";
import UniverPresetSheetsCoreEnUs from "@univerjs/preset-sheets-core/locales/en-US";
import { UniverSheetsCoreWorkerPreset } from "@univerjs/preset-sheets-core/worker";
import UniverPresetSheetsFilterEnUs from "@univerjs/preset-sheets-filter/locales/en-US";
import { UniverSheetsFilterWorkerPreset } from "@univerjs/preset-sheets-filter/worker";
import { createUniver, LocaleType, mergeLocales } from "@univerjs/presets";

createUniver({
  locale: LocaleType.EN_US,
  locales: {
    [LocaleType.EN_US]: mergeLocales(
      UniverPresetSheetsCoreEnUs,
      UniverPresetSheetsFilterEnUs,
      UniverPresetSheetsAdvancedEnUs,
    ),
  },
  presets: [
    UniverSheetsCoreWorkerPreset(),
    UniverSheetsFilterWorkerPreset(),
    UniverSheetsAdvancedWorkerPreset({
      // eslint-disable-next-line node/prefer-global/process
      license: process.env.UNIVER_CLIENT_LICENSE,
    }),
  ],
});
