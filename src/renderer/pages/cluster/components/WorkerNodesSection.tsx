import {
  Button,
  Container,
  FormField,
  Header,
  SpaceBetween,
} from "@cloudscape-design/components";
import { useQuery } from "@tanstack/react-query";
import { Control, useFieldArray, useFormContext } from "react-hook-form";
import { ClusterInput } from "../../../../configSchema";
import { trpc } from "../../../client";
import { ScalingTypeField } from "./ScalingTypeField";
import { hetznerInstanceTypeToOption } from "./ServerTypeSelect";
import { WorkerInstanceField } from "./WorkerInstanceField";
import { useEffect } from "react";
import ulid from "../../../../ulid";

export const WorkerNodesSection = ({
  control,
}: {
  control: Control<ClusterInput>;
}) => {
  const {
    watch,
    formState: { errors },
  } = useFormContext<ClusterInput>();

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
    error: instanceTypesError,
  } = useQuery({
    ...trpc.hetzner.instanceTypes.queryOptions({
      apiToken: apiKey,
      region: region,
    }),
    enabled: Boolean(apiKey && region),
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "workerInstanceGroups",
  });

  const appendWorkerPool = () => {
    const firstAvailable = hetznerInstanceTypes?.find(
      (serverType) => serverType.available
    );

    const firstDatacenter = datacenters?.[0]?.location.name;
    if (!firstAvailable || !firstDatacenter) return;

    append({
      id: ulid(6),
      type: hetznerInstanceTypeToOption(firstAvailable).value!,
      datacenter: firstDatacenter,
      count: 1,
      min: 1,
      max: 3,
    });
  };

  useEffect(() => {
    if (id) return;

    fields.forEach((_, index) => remove(index));

    appendWorkerPool();
  }, [hetznerInstanceTypes, datacenters, id]);

  if (isLoadingInstanceTypes || instanceTypesError || !datacenters)
    return <></>;

  return (
    <Container header={<Header>Worker nodes</Header>}>
      <SpaceBetween size="l">
        <ScalingTypeField control={control} />

        <FormField
          label="Worker pools"
          errorText={errors.workerInstanceGroups?.message}
        >
          <SpaceBetween size="s">
            {fields.map((field, i) => (
              <WorkerInstanceField
                key={i}
                index={i}
                control={control}
                remove={remove}
                length={fields.length}
              />
            ))}

            <Button
              fullWidth
              formAction="none"
              iconName="add-plus"
              onClick={appendWorkerPool}
            >
              Add pool
            </Button>
          </SpaceBetween>
        </FormField>
      </SpaceBetween>
    </Container>
  );
};
