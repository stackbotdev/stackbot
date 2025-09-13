import {
  Alert,
  Box,
  BreadcrumbGroup,
  Button,
  Spinner,
} from "@cloudscape-design/components";
import { useSubscription } from "@trpc/tanstack-react-query";
import { useMemo, useState } from "react";
import { trpc } from "../client";
import CustomAppLayout from "../CustomAppLayout";
import Logs from "../Logs";
import { useMutation, useQuery } from "@tanstack/react-query";

export default function SyncPage() {
  const [showLogs, setShowLogs] = useState(false);

  const { data: cluster } = useQuery(trpc.cluster.default.queryOptions());

  const { data: taskId, mutate } = useMutation(
    trpc.cluster.sync.mutationOptions()
  );

  const { data, error } = useSubscription({
    ...trpc.task.status.subscriptionOptions({ taskId: taskId || "" }),
    enabled: Boolean(taskId),
  });

  console.log(data, error);

  return (
    <CustomAppLayout
      content={
        <>
          {data?.state === "pending" && (
            <Alert header="Waiting in line" type="info">
              <Spinner /> There are tasks pending completion.
            </Alert>
          )}

          {data?.state === "running" && (
            <Alert header="Syncing cluster" type="info">
              <Spinner /> Your cluster is being synced. This may take a few
              minutes.
            </Alert>
          )}

          {data?.state === "success" && (
            <Alert header="Success" type="success">
              Your cluster is synced.
            </Alert>
          )}

          {data?.state === "error" && (
            <Alert header="Error" type="error">
              An error occurred while syncing the cluster.
              <Box margin={{ left: "s" }} variant="span">
                {!showLogs && (
                  <Button variant="primary" onClick={() => setShowLogs(true)}>
                    Show logs
                  </Button>
                )}
              </Box>
            </Alert>
          )}

          {!data && (
            <Button onClick={() => mutate({ id: cluster?.id || "" })}>
              Sync
            </Button>
          )}

          {showLogs && data?.state === "error" && (
            <Box margin={{ top: "l" }}>
              <Logs logs={data?.output || []} />
            </Box>
          )}
        </>
      }
      breadcrumbs={
        <BreadcrumbGroup items={[{ text: "StackBot", href: "/" }]} />
      }
    />
  );
}
