import { useQuery } from "@tanstack/react-query";
import {
  Control,
  FieldPath,
  FieldValues,
  useFormContext,
} from "react-hook-form";
import { ClusterInput } from "../../../../configSchema";
import { trpc } from "../../../client";
import { ControlledSelect } from "../../../components/ControlledSelect";

interface DatacenterSelectProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> {
  control: Control<TFieldValues>;
  name: TName;
}

export function DatacenterSelect<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>({ control, name }: DatacenterSelectProps<TFieldValues, TName>) {
  const { watch } = useFormContext<ClusterInput>();
  const region = watch("region");
  const apiKey = watch("apiKey");

  const { data: datacenters } = useQuery({
    ...trpc.hetzner.datacenters.queryOptions({
      apiToken: apiKey,
      region: region,
    }),
    enabled: Boolean(apiKey && region),
  });

  const options = datacenters?.map((datacenter) => ({
    label: datacenter.location.city,
    value: datacenter.name,
  }));

  return (
    <ControlledSelect
      control={control}
      name={name}
      options={options}
      empty="No datacenter available"
    />
  );
}
