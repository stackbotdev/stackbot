import { useEffect, useMemo, useRef } from "react";
import { Terminal } from "xterm";
import { FitAddon } from "xterm-addon-fit";

export default function Logs({ logs }: { logs: string[] }) {
  const terminalContainerRef = useRef<HTMLDivElement>(null);

  const [terminal, fitAddon] = useMemo(
    () => [new Terminal({ convertEol: true }), new FitAddon()],
    []
  );

  useEffect(() => {
    terminal.loadAddon(fitAddon);
    terminal.open(terminalContainerRef.current!);
  }, [terminal, fitAddon]);

  useEffect(() => {
    for (const log of logs) {
      terminal.write(log);
    }
  }, [logs]);

  return <div ref={terminalContainerRef} />;
}
