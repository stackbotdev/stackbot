import { CodeEditor } from "@cloudscape-design/components";
import Box from "@cloudscape-design/components/box";
import Button from "@cloudscape-design/components/button";
import FormField from "@cloudscape-design/components/form-field";
import Header from "@cloudscape-design/components/header";
import Input from "@cloudscape-design/components/input";
import Modal from "@cloudscape-design/components/modal";
import SpaceBetween from "@cloudscape-design/components/space-between";
import { useMutation, useQuery } from "@tanstack/react-query";
import { inferRouterOutputs } from "@trpc/server";
import ace from "ace-code";
import { useEffect, useId } from "react";
import { Controller, useForm } from "react-hook-form";
import { AppRouter } from "../../../router";
import { trpc } from "../../client";
import { ControlledSelect } from "../../components/ControlledSelect";

export type Chart =
  inferRouterOutputs<AppRouter>["charts"]["list"]["data"]["packages"][number];

interface FormData {
  release: {
    name: string;
    namespace: string;
    values: string;
  };
  chart: {
    version: string;
  };
}

export default function InstallChartModal({
  chart,
  visible,
  onDismiss,
}: {
  chart: Chart | null;
  visible: boolean;
  onDismiss: () => void;
}) {
  const formId = useId();
  const { control, handleSubmit, setValue } = useForm<FormData>({
    defaultValues: {
      release: {
        name: "",
        namespace: "",
        values: "",
      },
      chart: {
        version: "",
      },
    },
  });

  const { data: chartDetails } = useQuery(
    trpc.charts.get.queryOptions(
      {
        repository: chart?.repository.name ?? "",
        package: chart?.name ?? "",
      },
      { enabled: Boolean(chart) }
    )
  );

  const { mutate: release, error } = useMutation(
    trpc.charts.release.mutationOptions()
  );

  useEffect(() => {
    if (chartDetails) {
      const namespace = chartDetails.data.readme?.match(
        /(-n|--namespace) ([a-zA-Z0-9-]*)/
      );

      if (namespace) {
        setValue("release.namespace", namespace[2]);
      } else {
        setValue("release.namespace", chartDetails.data.name);
      }

      setValue("release.name", chartDetails.data.name);
    }

    if (chartDetails?.data.available_versions?.length ?? 0 > 0) {
      setValue(
        "chart.version",
        chartDetails!.data.available_versions[0].version
      );
    }
  }, [chartDetails]);

  function onSubmit(data: FormData) {
    release({
      ...data,
      chart: { name: chart!.name, version: data.chart.version },
      repository: { name: chart!.repository.name, url: chart!.repository.url },
    });
  }

  console.log(chartDetails, error);

  return (
    <Modal
      onDismiss={onDismiss}
      visible={visible}
      footer={
        <Box float="right">
          <SpaceBetween direction="horizontal" size="xs">
            <Button variant="link">Cancel</Button>
            <Button variant="primary" form={formId}>
              Install
            </Button>
          </SpaceBetween>
        </Box>
      }
      header={<Header variant="h1">Install {chart?.name}</Header>}
    >
      <form id={formId} onSubmit={handleSubmit(onSubmit)}>
        <SpaceBetween size="s">
          <Box>{chart?.description}</Box>

          <FormField
            label="Release name"
            description="Helm charts can be installed multiple times under different release names."
          >
            <Controller
              control={control}
              name="release.name"
              render={({ field }) => (
                <Input
                  value={field.value}
                  onChange={(e) => field.onChange(e.detail.value)}
                  onBlur={field.onBlur}
                />
              )}
            />
          </FormField>

          <FormField
            label="Namespace"
            description="The namespace to install the chart into."
          >
            <Controller
              control={control}
              name="release.namespace"
              render={({ field }) => (
                <Input
                  value={field.value}
                  onChange={(e) => field.onChange(e.detail.value)}
                  onBlur={field.onBlur}
                />
              )}
            />
          </FormField>

          <FormField
            label="Version"
            description="The version of the chart to install."
          >
            <ControlledSelect
              control={control}
              name="chart.version"
              options={chartDetails?.data.available_versions.map((version) => ({
                label: version.version,
                value: version.version,
              }))}
            />
          </FormField>

          <FormField
            description="The values to pass to the chart install."
            label="Values"
          >
            <Controller
              control={control}
              name="release.values"
              render={({ field }) => (
                <CodeEditor
                  value={field.value}
                  language="yaml"
                  onChange={(e) => field.onChange(e.detail.value)}
                  onPreferencesChange={(e) => {
                    console.log(e);
                  }}
                  ace={ace}
                />
              )}
            />
          </FormField>
        </SpaceBetween>
      </form>
    </Modal>
  );
}
