import {
  AppLayout,
  Button,
  SideNavigation,
  SplitPanel,
} from "@cloudscape-design/components";
import TaskLogs from "./TaskLogs";
import { trpc } from "./client";
import { useMutation } from "@tanstack/react-query";

export default function CustomAppLayout({
  content,
  breadcrumbs,
}: {
  content: React.ReactNode;
  breadcrumbs: React.ReactNode;
}) {
  const { mutate: interrupt } = useMutation(
    trpc.task.interrupt.mutationOptions()
  );

  return (
    <AppLayout
      breadcrumbs={breadcrumbs}
      navigationOpen={true}
      navigation={
        <SideNavigation
          header={{
            href: "#/",
            text: "StackBot",
          }}
          items={[
            { type: "link", text: `Environments`, href: `#/environments` },
            { type: "link", text: `Helm Charts`, href: `#/helm-charts` },
            {
              type: "link",
              text: `Cluster settings`,
              href: `#/cluster/settings`,
            },
          ]}
        />
      }
      toolsHide
      content={content}
      splitPanel={
        <SplitPanel header="Logs" hidePreferencesButton>
          <TaskLogs />
          <Button onClick={() => interrupt()}>Interrupt</Button>
        </SplitPanel>
      }
    />
  );
}
