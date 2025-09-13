import fs from "fs";
import lockfile from "proper-lockfile";
import yaml from "yaml";
import { Config, configSchema } from "./configSchema";
import { app } from "electron";
import path from "path";

const defaultConfig = {
  clusters: [],
};

const configDir = app.isPackaged
  ? `${app.getPath("userData")}/config`
  : process.cwd();
const configPath = path.join(configDir, "config.yaml");
const lockfilePath = path.join(configDir, "config.lock");

function ensureConfigExists() {
  if (!fs.existsSync(configPath)) {
    fs.writeFileSync(configPath, yaml.stringify(defaultConfig));
  }
}

export function readConfig() {
  return new Promise<Config>((resolve, reject) => {
    lockfile
      .lock(configPath, {
        lockfilePath,
      })
      .then((release) => {
        try {
          ensureConfigExists();
          const data = fs.readFileSync(configPath, "utf8");
          const config = yaml.parse(data);
          const validatedConfig = configSchema.parse(config);
          resolve(validatedConfig);
        } catch (error) {
          reject(error);
        } finally {
          release();
        }
      })
      .catch((err) => {
        reject(err);
      });
  });
}

export function updateConfig(updateFn: (config: Config) => Config) {
  return new Promise((resolve, reject) => {
    lockfile
      .lock(configPath, {
        lockfilePath,
      })
      .then((release) => {
        try {
          ensureConfigExists();

          const data = fs.readFileSync(configPath, "utf8");
          const config = yaml.parse(data);
          const validatedConfig = configSchema.parse(config);
          const newConfig = updateFn(validatedConfig);
          const validatedNewConfig = configSchema.parse(newConfig);
          fs.writeFileSync(configPath, yaml.stringify(validatedNewConfig));

          release();
          resolve(validatedNewConfig);
        } catch (error) {
          release();
          reject(error);
        }
      })
      .catch((err) => {
        reject(err);
      });
  });
}
