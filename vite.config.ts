import { resolve } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import { defineConfig, loadEnv } from "vite";
import packageJson from "./package.json";

const root = fileURLToPath(new URL(".", import.meta.url));

export default ({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return defineConfig({
    server: {
      cors: true,
      proxy: {
        "/universer-api": {
          target: env.UNIVER_ENDPOINT || "http://localhost:3010",
          changeOrigin: true,
          ws: true,
        },
      },
      allowedHosts: ["local.univer.plus"],
    },
    define: {
      "process.env.UNIVER_CLIENT_LICENSE": `"${env.UNIVER_CLIENT_LICENSE || "%%UNIVER_CLIENT_LICENSE_PLACEHOLDER%%"}"`,
      "process.env.UNIVER_VERSION": `"${packageJson.dependencies["@univerjs/presets"]}"`,
    },
    build: {
      rollupOptions: {
        input: {
          index: resolve(root, "index.html"),
          presetSheetsCore: resolve(root, "preset-sheets-core/index.html"),
          presetSheetsCoreWithWorker: resolve(root, "preset-sheets-core-with-worker/index.html"),
          presetSheetsAdvanced: resolve(root, "preset-sheets-advanced/index.html"),
          presetSheetsCollaboration: resolve(root, "preset-sheets-collaboration/index.html"),
          presetSheetsCollaborationWithWorker: resolve(
            root,
            "preset-sheets-collaboration-with-worker/index.html",
          ),
          umdPresetSheetsCore: resolve(root, "umd/preset-sheets-core/index.html"),
          umdPresetSheetsAdvanced: resolve(root, "umd/preset-sheets-advanced/index.html"),
          umdPresetSheetsCollaboration: resolve(root, "umd/preset-sheets-collaboration/index.html"),
        },
      },
    },
  });
};
