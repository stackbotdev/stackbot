import CodeView from "@cloudscape-design/code-view/code-view";
// @ts-expect-error
import yamlHighlight from "@cloudscape-design/code-view/highlight/yaml";
import {
  Alert,
  Box,
  Button,
  Container,
  CopyToClipboard,
  Form,
  FormField,
  Header,
  Input,
  Modal,
  SpaceBetween,
  Tiles,
} from "@cloudscape-design/components";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useSubscription } from "@trpc/tanstack-react-query";
import { useId, useState } from "react";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { ClusterInput, clusterSchemaInput } from "../../../configSchema";
import { trpc } from "../../client";
import { ControlPlaneSection } from "./components/ControlPlaneSection";
import { RegionSelect } from "./components/RegionSelect";
import { WorkerNodesSection } from "./components/WorkerNodesSection";

const PROVIDER_OPTIONS = [
  {
    value: "hetzner",
    label: "Hetzner",
    description:
      "Choosing Hetzner, StackBot will provision and manage virtual machines on Hetzner cloud.",
  },
] as const;

export default function SetupPage({
  defaultValues,
  onSubmit,
}: {
  defaultValues?: ClusterInput;
  onSubmit: (data: ClusterInput) => Promise<void>;
}) {
  const formId = useId();
  const [showKubeconfigModal, setShowKubeconfigModal] = useState(false);
  const form = useForm<ClusterInput>({
    resolver: zodResolver(clusterSchemaInput),
    defaultValues: defaultValues ?? {
      provider: "hetzner",
      apiKey: "",
      region: "eu-central",
      scalingType: "static",
      controlPlaneInstances: [],
      workerInstanceGroups: [],
    },
    mode: "onChange",
  });

  const {
    watch,
    control,
    handleSubmit,
    formState: { isSubmitted },
    formState: { errors },
  } = form;

  const id = watch("id");

  const { data: syncStatus } = useSubscription(
    trpc.task.status.subscriptionOptions(
      { taskId: `sync-${id}` },
      { enabled: Boolean(id) }
    )
  );

  const { data: kubeconfig } = useQuery(
    trpc.cluster.kubeconfig.queryOptions(
      { id: id ?? "" },
      { enabled: Boolean(id) && syncStatus?.state !== "running" }
    )
  );

  const { mutate: syncCluster } = useMutation(
    trpc.cluster.sync.mutationOptions()
  );

  async function _onSubmit(data: ClusterInput) {
    await onSubmit(data);
    syncCluster({ id: id! });
  }

  function getSyncStatusText() {
    if (syncStatus?.state === "pending") return "Waiting...";
    if (syncStatus?.state === "running") return "Syncing...";
    return "Save & sync";
  }

  return (
    <>
      {showKubeconfigModal && (
        <Modal
          header="Kubeconfig"
          visible={showKubeconfigModal}
          onDismiss={() => setShowKubeconfigModal(false)}
          footer={
            <Box float="right">
              <SpaceBetween direction="horizontal" size="xs">
                <Button
                  variant="link"
                  onClick={() => setShowKubeconfigModal(false)}
                >
                  Close
                </Button>

                <CopyToClipboard
                  textToCopy={kubeconfig ?? ""}
                  copySuccessText="Copied to clipboard"
                  copyErrorText="Failed to copy to clipboard"
                />
              </SpaceBetween>
            </Box>
          }
        >
          <CodeView content={kubeconfig ?? ""} highlight={yamlHighlight} />
        </Modal>
      )}

      <FormProvider {...form}>
        <form id={formId} onSubmit={handleSubmit(_onSubmit)}>
          <Form
            header={
              <Header
                variant="h2"
                description="Define where to deploy your cluster and its settings"
              >
                Setup you cluster
              </Header>
            }
            actions={
              <SpaceBetween direction="horizontal" size="xs">
                {id && (
                  <Button
                    formAction="none"
                    ariaLabel="Show Kubeconfig"
                    onClick={() => setShowKubeconfigModal(true)}
                    disabled={!kubeconfig}
                    disabledReason="Kubeconfig is not available yet."
                  >
                    Show Kubeconfig
                  </Button>
                )}

                <Button
                  form={formId}
                  variant="primary"
                  ariaLabel="Create cluster"
                  disabled={
                    syncStatus?.state === "pending" ||
                    syncStatus?.state === "running"
                  }
                >
                  {getSyncStatusText()}
                </Button>
              </SpaceBetween>
            }
          >
            <SpaceBetween size="xl">
              <Container header={<Header>Provider settings</Header>}>
                <SpaceBetween size="l">
                  <FormField label="Cloud provider">
                    <Controller
                      control={control}
                      name="provider"
                      render={({ field: { value, onChange } }) => (
                        <Tiles
                          value={value}
                          onChange={({ detail }) => onChange(detail.value)}
                          items={PROVIDER_OPTIONS}
                        />
                      )}
                    />
                  </FormField>

                  <FormField
                    label="Hetzner API Key"
                    constraintText="Dont worry, your Hetzner API Key will be safely stored on our servers."
                    errorText={errors.apiKey?.message}
                  >
                    <Controller
                      control={control}
                      name="apiKey"
                      render={({ field: { value, onChange, onBlur } }) => (
                        <Input
                          type="password"
                          placeholder="Paste your Hetzner API Key here"
                          value={value}
                          onChange={({ detail }) => onChange(detail.value)}
                          onBlur={onBlur}
                        />
                      )}
                    />
                  </FormField>

                  <FormField
                    label="Region"
                    description="Choose a location for your cluster."
                  >
                    <RegionSelect control={control} name="region" />
                  </FormField>
                </SpaceBetween>
              </Container>

              <ControlPlaneSection control={control} />
              <WorkerNodesSection control={control} />

              {isSubmitted && syncStatus?.state === "success" && (
                <Alert type="info" header="Cluster is synced">
                  Your cluster is synced and ready to use.
                </Alert>
              )}

              {isSubmitted && syncStatus?.state === "error" && (
                <Alert type="error" header="Cluster is not synced">
                  Your cluster is not synced. Please try again.
                </Alert>
              )}
            </SpaceBetween>
          </Form>
        </form>
      </FormProvider>
    </>
  );
}
