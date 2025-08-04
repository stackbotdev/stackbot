import { spawn, SpawnOptionsWithoutStdio } from "child_process";
import { on } from "events";
import { PassThrough } from "stream";

export default function run(
  command: string,
  args: string[],
  options: SpawnOptionsWithoutStdio
) {
  const child = spawn(command, args, options);
  const passthrough = new PassThrough();

  child.stdout.pipe(passthrough);
  child.stderr.pipe(passthrough);

  child.on("exit", () => {
    passthrough.end();
  });

  return on(passthrough, "data", {
    signal: options.signal,
    close: ["exit", "end"],
  });
}
