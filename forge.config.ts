import { MakerDeb } from "@electron-forge/maker-deb";
import { MakerRpm } from "@electron-forge/maker-rpm";
import { MakerSquirrel } from "@electron-forge/maker-squirrel";
import { MakerZIP } from "@electron-forge/maker-zip";
import { AutoUnpackNativesPlugin } from "@electron-forge/plugin-auto-unpack-natives";
import { FusesPlugin } from "@electron-forge/plugin-fuses";
import { WebpackPlugin } from "@electron-forge/plugin-webpack";
import type { ForgeConfig } from "@electron-forge/shared-types";
import { FuseV1Options, FuseVersion } from "@electron/fuses";
import extract from "extract-zip";
import fs from "fs";
import https from "https";

import path from "path";
import { mainConfig } from "./webpack.main.config";
import { rendererConfig } from "./webpack.renderer.config";

async function downloadFile(url: string, outputPath: string) {
  if (fs.existsSync(outputPath)) {
    return;
  }

  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      if (response.statusCode === 302) {
        return downloadFile(response.headers.location as string, outputPath)
          .then(resolve)
          .catch(reject);
      }

      const file = fs.createWriteStream(outputPath);
      response.pipe(file);

      file.on("finish", () => {
        file.close();
        resolve(true);
      });

      file.on("error", (err) => {
        fs.unlinkSync(outputPath);
        reject(err);
      });
    });
  });
}

const config: ForgeConfig = {
  hooks: {
    generateAssets: async (context) => {
      await downloadFile(
        "https://github.com/opentofu/opentofu/releases/download/v1.10.5/tofu_1.10.5_darwin_arm64.zip",
        path.join("./bin", "tofu_darwin_arm64.zip")
      );

      await extract(path.join("./bin", "tofu_darwin_arm64.zip"), {
        dir: path.join(path.resolve("./bin"), "tofu_darwin_arm64"),
      });

      await downloadFile(
        "https://releases.hashicorp.com/packer/1.14.1/packer_1.14.1_darwin_arm64.zip",
        path.join("./bin", "packer_darwin_arm64.zip")
      );

      await extract(path.join("./bin", "packer_darwin_arm64.zip"), {
        dir: path.join(path.resolve("./bin"), "packer_darwin_arm64"),
      });
    },
  },
  packagerConfig: {
    asar: true,
    extraResource: ["./bin/tofu_darwin_arm64", "./bin/packer_darwin_arm64"],
  },
  rebuildConfig: {},
  makers: [
    new MakerSquirrel({}),
    new MakerZIP({}, ["darwin"]),
    new MakerRpm({}),
    new MakerDeb({}),
  ],
  plugins: [
    new AutoUnpackNativesPlugin({}),
    new WebpackPlugin({
      mainConfig,
      renderer: {
        config: rendererConfig,
        entryPoints: [
          {
            html: "./src/index.html",
            js: "./src/renderer.tsx",
            name: "main_window",
            preload: {
              js: "./src/preload.ts",
            },
          },
        ],
      },
    }),
    // Fuses are used to enable/disable various Electron functionality
    // at package time, before code signing the application
    new FusesPlugin({
      version: FuseVersion.V1,
      [FuseV1Options.RunAsNode]: false,
      [FuseV1Options.EnableCookieEncryption]: true,
      [FuseV1Options.EnableNodeOptionsEnvironmentVariable]: false,
      [FuseV1Options.EnableNodeCliInspectArguments]: false,
      [FuseV1Options.EnableEmbeddedAsarIntegrityValidation]: true,
      [FuseV1Options.OnlyLoadAppFromAsar]: true,
    }),
  ],
};

export default config;
