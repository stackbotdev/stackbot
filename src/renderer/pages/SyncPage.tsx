import { BreadcrumbGroup } from "@cloudscape-design/components";
import CustomAppLayout from "../CustomAppLayout";
import { useSubscription } from "@trpc/tanstack-react-query";
import { trpc } from "../client";
import { useQuery } from "@tanstack/react-query";
import { useState, useEffect, useRef, useMemo } from "react";
import { Terminal } from "@xterm/xterm";
import { FitAddon } from "@xterm/addon-fit";

export default function SyncPage() {
  const { data: cluster } = useQuery(trpc.cluster.default.queryOptions());
  const [log, setLog] = useState<any[]>([]);

  const { data: line, error } = useSubscription({
    ...trpc.cluster.sync.subscriptionOptions({ id: cluster?.id ?? 0 }),
    enabled: Boolean(cluster),
  });

  const terminal = useMemo(
    () => new Terminal({ convertEol: true, rows: 30 }),
    []
  );

  const fitAddon = useMemo(() => new FitAddon(), []);

  useEffect(() => {
    if (line) {
      terminal.write(line);
    }
  }, [line]);

  useEffect(() => {
    terminal.loadAddon(fitAddon);
    terminal.open(document.getElementById("terminal")!);
    fitAddon.fit();
  }, []);

  useEffect(() => {
    if (!fitAddon) return;
    
    const handleResize = () => {
      fitAddon.fit();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [fitAddon]);

  return (
    <CustomAppLayout
      content={<div id="terminal" />}
      breadcrumbs={
        <BreadcrumbGroup items={[{ text: "StackBot", href: "/" }]} />
      }
    />
  );
}
