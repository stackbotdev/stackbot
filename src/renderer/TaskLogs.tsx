import { useSubscription } from "@trpc/tanstack-react-query";
import { trpc } from "./client";
import { useEffect, useMemo, useRef } from "react";
import { Terminal } from "xterm";
import { FitAddon } from "xterm-addon-fit";
import { debounce } from "lodash";

export default function TaskLogs({ taskId }: { taskId?: string }) {
  const terminalContainerRef = useRef<HTMLDivElement>(null);

  const { data: line, error } = useSubscription(
    trpc.task.logs.subscriptionOptions({ taskId })
  );

  const [terminal, fitAddon] = useMemo(
    () => [new Terminal({ convertEol: true }), new FitAddon()],
    []
  );

  useEffect(() => {
    terminal.loadAddon(fitAddon);
    terminal.open(terminalContainerRef.current!);
  }, [terminal, fitAddon]);

  useEffect(() => {
    if (!line) return;
    terminal.write(line);
  }, [line]);

  useEffect(() => {
    if (!fitAddon || !terminalContainerRef.current) return;

    const resize = debounce(() => {
      try {
        fitAddon.fit();
      } catch (error) {
        console.error(error);
      }
    }, 100);

    const observer = new ResizeObserver(resize);
    observer.observe(terminalContainerRef.current);

    return () => {
      observer.disconnect();
    };
  }, [fitAddon, terminalContainerRef.current]);

  return <div ref={terminalContainerRef} />;
}
