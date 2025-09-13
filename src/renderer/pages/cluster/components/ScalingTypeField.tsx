import {
  FormField,
  Tiles,
} from "@cloudscape-design/components";
import {
  Control,
  Controller
} from "react-hook-form";
import { ClusterInput } from "../../../../configSchema";

export const SCALING_TYPE_OPTIONS = [
  {
    value: "static",
    label: "Static",
    description:
      "StackBot will deploy a fixed number of worker nodes. You can add or remove worker nodes at any time.",
  },
  {
    value: "auto-scaling",
    label: "Auto-scaling",
    description:
      "StackBot will automatically add and remove nodes as required.",
  },
] as const;

export const ScalingTypeField = ({
  control,
}: {
  control: Control<ClusterInput>;
}) => (
  <FormField label="Scaling type">
    <Controller
      control={control}
      name="scalingType"
      render={({ field: { value, onChange } }) => (
        <Tiles
          value={value}
          onChange={({ detail }) => onChange(detail.value)}
          items={SCALING_TYPE_OPTIONS}
        />
      )}
    />
  </FormField>
);
