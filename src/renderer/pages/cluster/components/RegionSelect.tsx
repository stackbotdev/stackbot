import { Select } from "@cloudscape-design/components";
import { Control, Controller } from "react-hook-form";

interface RegionSelectProps {
  control: Control<any>;
  name: string;
}

const REGIONS = [
  "eu-central",
  "us-east",
  "us-west",
  "ap-northeast",
  "ap-southeast",
];

export function RegionSelect({ control, name }: RegionSelectProps) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange, onBlur } }) => (
        <Select
          empty="No region available"
          options={REGIONS.map((region) => ({
            label: region,
            value: region,
          }))}
          selectedOption={{
            label: value,
            value: value,
          }}
          onChange={({ detail }) => onChange(detail.selectedOption.value)}
          onBlur={onBlur}
        />
      )}
    />
  );
}
