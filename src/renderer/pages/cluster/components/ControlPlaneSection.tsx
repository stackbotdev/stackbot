import {
  Box,
  Container,
  FormField,
  Grid,
  Header,
  Spinner,
} from "@cloudscape-design/components";
import { Control, useFieldArray, useFormContext } from "react-hook-form";
import { ClusterInput } from "../../../../configSchema";
import { DatacenterSelect } from "./DatacenterSelect";
import {
  hetznerInstanceTypeToOption,
  ServerTypeSelect,
} from "./ServerTypeSelect";
import { trpc } from "../../../client";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";

interface ControlPlaneSectionProps {
  control: Control<ClusterInput>;
}

export function ControlPlaneSection({ control }: ControlPlaneSectionProps) {
  const { watch } = useFormContext<ClusterInput>();
  
  const id = watch("id");
  const region = watch("region");
  const apiKey = watch("apiKey");
  
  const { data: datacenters } = useQuery({
    ...trpc.hetzner.datacenters.queryOptions({
      apiToken: apiKey,
      region: region,
    }),
    enabled: Boolean(apiKey && region),
  });

  const {
    data: hetznerInstanceTypes,
    isPending: isLoadingInstanceTypes,
    isEnabled: isEnabledInstanceTypes,
    error: instanceTypesError,
  } = useQuery({
    ...trpc.hetzner.instanceTypes.queryOptions({
      apiToken: apiKey,
      region: region,
    }),
    enabled: Boolean(apiKey && region),
  });

  const { fields, append, remove } = useFieldArray<
    ClusterInput,
    "controlPlaneInstances"
  >({
    control,
    name: "controlPlaneInstances",
  });

  useEffect(() => {
    if (id) return;

    if (hetznerInstanceTypes?.length && datacenters?.length) {
      const firstAvailable = hetznerInstanceTypes?.find(
        (serverType) => serverType.available
      );

      if (!firstAvailable) return;
      fields.forEach((_, index) => remove(index));

      append({
        id: "main",
        type: hetznerInstanceTypeToOption(firstAvailable).value!,
        datacenter: datacenters[0].location.name,
      });
    }
  }, [hetznerInstanceTypes, datacenters, id]);

  if (instanceTypesError)
    return (
      <Box textAlign="center">
        Error loading instance types: {instanceTypesError.message}
      </Box>
    );

  if (!isEnabledInstanceTypes) return <></>;
  if (isLoadingInstanceTypes)
    return (
      <Box textAlign="center">
        <Spinner size="large" />
      </Box>
    );

  return (
    <Container header={<Header>Control plane</Header>}>
      {fields.map((field, index) => (
        <FormField key={field.id} label="Instance type">
          <Grid gridDefinition={[{ colspan: 8 }, { colspan: 4 }]}>
            <FormField stretch description="Select your VM instance type.">
              <ServerTypeSelect
                control={control}
                name={`controlPlaneInstances.${index}.type`}
              />
            </FormField>

            <FormField stretch description="Select your datacenter">
              <DatacenterSelect
                control={control}
                name={`controlPlaneInstances.${index}.datacenter`}
              />
            </FormField>
          </Grid>
        </FormField>
      ))}
    </Container>
  );
}
