import { type SelectProps } from "@cloudscape-design/components";
import { useQuery } from "@tanstack/react-query";
import { inferRouterOutputs } from "@trpc/server";
import {
  Control,
  FieldPath,
  FieldValues,
  useFormContext,
} from "react-hook-form";
import { AppRouter } from "../../../../router";
import { trpc } from "../../../client";
import { ControlledSelect } from "../../../components/ControlledSelect";
import { ClusterInput } from "../../../../configSchema";

type HetznerServerType =
  inferRouterOutputs<AppRouter>["hetzner"]["instanceTypes"][number];

interface ServerTypeSelectProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> {
  control: Control<TFieldValues>;
  name: TName;
  serverTypes?: HetznerServerType[];
  placeholder?: string;
  empty?: string;
  triggerVariant?: SelectProps.TriggerVariant;
}

function hetznerInstanceTypeToOption(
  serverType: HetznerServerType
): SelectProps.Option {
  return {
    label: serverType.description,
    value: serverType.name,
    description: `${serverType.name.startsWith("cx") ? "Intel" : "AMD"} ${
      serverType.architecture
    }`,
    tags: [
      `${serverType.cores} cores`,
      `${serverType.memory} GB RAM`,
      `${serverType.disk} GB SSD`,
    ],
    disabled: !serverType.available,
    disabledReason: "Not available in this region",
  };
}

export function ServerTypeSelect<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>({
  control,
  name,
  placeholder = "Select server type",
  empty = "No server types available",
  triggerVariant = "option",
}: ServerTypeSelectProps<TFieldValues, TName>) {
  const { getValues } = useFormContext<ClusterInput>();
  const region = getValues("region");
  const apiKey = getValues("apiKey");

  const { data: serverTypes } = useQuery({
    ...trpc.hetzner.instanceTypes.queryOptions({
      apiToken: apiKey,
      region: region,
    }),
    enabled: Boolean(apiKey && region),
  });

  return (
    <ControlledSelect
      control={control}
      name={name}
      options={serverTypes?.map(hetznerInstanceTypeToOption)}
      placeholder={placeholder}
      empty={empty}
      triggerVariant={triggerVariant}
    />
  );
}

// Export the helper function for use in other components
export { hetznerInstanceTypeToOption };
