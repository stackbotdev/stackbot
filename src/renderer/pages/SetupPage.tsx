import {
  AppLayout,
  BreadcrumbGroup,
  Button,
  Container,
  Form,
  FormField,
  Header,
  Hotspot,
  Input,
  Select,
  SpaceBetween,
  Tiles,
  type SelectProps,
} from "@cloudscape-design/components";
import { useMutation, useQuery } from "@tanstack/react-query";
import { inferRouterOutputs } from "@trpc/server";
import { Controller, useForm } from "react-hook-form";
import { trpc } from "../client";
import { AppRouter } from "../../router";
import { useEffect } from "react";
import { useNavigate } from "react-router";

type Provider = "hetzner";

interface FormData {
  provider: Provider;
  apiKey: string;
  region: SelectProps.Option;
  controlPlaneInstanceType: SelectProps.Option | null;
  workerInstanceType: SelectProps.Option | null;
}

type HetznerServerType =
  inferRouterOutputs<AppRouter>["hetzner"]["instanceTypes"]["data"]["server_types"][number];

function hetznerInstanceTypeToOption(
  serverType: HetznerServerType
): SelectProps.Option {
  return { label: serverType.description, value: serverType.name };
}

export default function SetupPage() {
  const navigate = useNavigate();

  const { control, getValues, setValue, watch, handleSubmit } =
    useForm<FormData>({
      defaultValues: {
        provider: "hetzner",
        apiKey: "",
        region: {
          label: "Helsink",
          value: "hel1",
          tags: ["eu-central"],
        },
        controlPlaneInstanceType: null,
        workerInstanceType: null,
      },
    });

  watch("apiKey");

  const { data: hetznerInstanceTypes } = useQuery({
    ...trpc.hetzner.instanceTypes.queryOptions({
      apiToken: getValues("apiKey"),
    }),
    enabled: Boolean(getValues("apiKey")),
  });

  useEffect(() => {
    if (hetznerInstanceTypes?.data.server_types.length) {
      const cx22 = hetznerInstanceTypes?.data.server_types.find(
        (serverType) => serverType.name === "cx22"
      );

      if (!cx22) return;
      setValue("controlPlaneInstanceType", hetznerInstanceTypeToOption(cx22));
    }
  }, [hetznerInstanceTypes]);

  const { mutateAsync } = useMutation(trpc.cluster.create.mutationOptions());

  async function onSubmit(data: FormData) {
    await mutateAsync({
      provider: data.provider,
      apiKey: data.apiKey,
      controlPlaneInstanceType: data.controlPlaneInstanceType!.value!,
    });

    navigate("/");
  }

  return (
    <AppLayout
      breadcrumbs={
        <BreadcrumbGroup
          items={[
            { text: "StackBot", href: "/" },
            { text: "Setup", href: "/setup" },
          ]}
        />
      }
      navigationHide
      toolsHide
      content={
        <form onSubmit={handleSubmit(onSubmit)}>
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
                <Button variant="link" href="/clusters">
                  Cancel
                </Button>

                <Hotspot hotspotId="create-job-button">
                  <Button variant="primary" ariaLabel="Create cluster">
                    Create cluster
                  </Button>
                </Hotspot>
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
                          items={[
                            {
                              value: "hetzner",
                              label: "Hetzner",
                              description:
                                "Choosing Hetzner, StackBot will provision and manage virtual machines on Hetzner cloud.",
                            },
                          ]}
                        />
                      )}
                    />
                  </FormField>

                  <FormField
                    label="Hetzner API Key"
                    constraintText="Dont worry, your Hetzner API Key will be safely stored on our servers."
                  >
                    <Hotspot hotspotId="transcription-job-name">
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
                    </Hotspot>
                  </FormField>

                  <FormField
                    label="Region"
                    description="Choose a location for your cluster."
                  >
                    <Hotspot hotspotId="input-file-selector">
                      <Controller
                        control={control}
                        name="region"
                        render={({ field: { value, onChange, onBlur } }) => (
                          <Select
                            empty="No region available"
                            options={[
                              {
                                label: "Helsink",
                                value: "hel1",
                                tags: ["eu-central"],
                              },
                            ]}
                            selectedOption={value}
                            onChange={({ detail }) =>
                              onChange(detail.selectedOption)
                            }
                            onBlur={onBlur}
                          />
                        )}
                      />
                    </Hotspot>
                  </FormField>
                </SpaceBetween>
              </Container>

              {Boolean(hetznerInstanceTypes?.data.server_types) && (
                <Container header={<Header>Control plane</Header>}>
                  <FormField
                    label="Instance type"
                    description="Select your VM instance type."
                  >
                    <Controller
                      control={control}
                      name="controlPlaneInstanceType"
                      render={({ field: { value, onChange, onBlur } }) => (
                        <Select
                          triggerVariant="option"
                          options={hetznerInstanceTypes?.data.server_types.map(
                            hetznerInstanceTypeToOption
                          )}
                          selectedOption={value}
                          onChange={({ detail }) =>
                            onChange(detail.selectedOption)
                          }
                          onBlur={onBlur}
                        />
                      )}
                    />
                  </FormField>
                </Container>
              )}
            </SpaceBetween>
          </Form>
        </form>
      }
    />
  );
}
