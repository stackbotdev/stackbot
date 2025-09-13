import { spawn, SpawnOptionsWithoutStdio } from "child_process";
import path from "path";
import Stream, { on, PassThrough } from "stream";
import { app } from "electron";

export default function run(
  command: string,
  args: string[],
  options: SpawnOptionsWithoutStdio
): Stream {
  const commandPath = path.join(
    app.isPackaged ? process.resourcesPath : process.cwd(),
    "bin",
    `${command}_${process.platform}_${process.arch}`,
    command
  );

  const child = spawn(commandPath, args, options);
  const passthrough = new PassThrough();

  child.stdout.on("data", (chunk) => {
    passthrough.write(chunk);
  });

  child.stderr.on("data", (chunk) => {
    passthrough.write(chunk);
  });

  child.on("exit", (code) => {
    if (code) {
      passthrough.emit(
        "error",
        new Error(`${command} ${args.join(" ")} exited with code ${code}`)
      );
    } else {
      passthrough.end();
    }
  });

  return passthrough;
}

export async function runAndGetOutput(
  command: string,
  args: string[],
  options: SpawnOptionsWithoutStdio
): Promise<string[]> {
  const outputStream = run(command, args, options);

  const output: string[] = [];
  for await (const line of on(outputStream, "data", {
    close: ["end"],
  })) {
    output.push(line.toString());
  }

  return output;
}
