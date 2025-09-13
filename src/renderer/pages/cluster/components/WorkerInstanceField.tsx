import { Button, FormField, Grid, Icon } from "@cloudscape-design/components";
import { Control, useFormContext, useFormState } from "react-hook-form";
import { ClusterInput } from "../../../../configSchema";
import { ControlledNumberInput } from "../../../components/ControlledNumberInput";
import { ServerTypeSelect } from "./ServerTypeSelect";
import { DatacenterSelect } from "./DatacenterSelect";

export const WorkerInstanceField = ({
  index,
  control,
  remove,
  length,
}: {
  index: number;
  control: Control<ClusterInput>;
  remove: (index: number) => void;
  length: number;
}) => {
  const { watch, getValues } = useFormContext<ClusterInput>();
  const { errors } = useFormState<ClusterInput>();

  const scalingType = watch("scalingType");

  return (
    <Grid
      key={index}
      gridDefinition={[{ colspan: 7 }, { colspan: 4 }, { colspan: 1 }]}
    >
      <FormField description="Select your VM instance type." stretch>
        <ServerTypeSelect
          control={control}
          name={`workerInstanceGroups.${index}.type`}
        />
      </FormField>

      <Grid
        gridDefinition={
          scalingType === "static"
            ? [{ colspan: 12 }, { colspan: 12 }]
            : [{ colspan: 12 }, { colspan: 6 }, { colspan: 6 }]
        }
      >
        <FormField description="Datacenter" stretch>
          <DatacenterSelect
            control={control}
            name={`workerInstanceGroups.${index}.datacenter`}
          />
        </FormField>

        {scalingType === "static" && (
          <FormField
            description="Pool size"
            stretch
            errorText={errors.workerInstanceGroups?.[index]?.count?.message}
          >
            <ControlledNumberInput
              control={control}
              name={`workerInstanceGroups.${index}.count`}
              min={1}
            />
          </FormField>
        )}

        {scalingType === "auto-scaling" && (
          <FormField
            description="Min nodes"
            stretch
            errorText={errors.workerInstanceGroups?.[index]?.min?.message}
          >
            <ControlledNumberInput
              control={control}
              name={`workerInstanceGroups.${index}.min`}
              min={1}
            />
          </FormField>
        )}

        {scalingType === "auto-scaling" && (
          <FormField
            description="Max nodes"
            stretch
            errorText={errors.workerInstanceGroups?.[index]?.max?.message}
          >
            <ControlledNumberInput
              control={control}
              name={`workerInstanceGroups.${index}.max`}
              min={1}
              validation={(value) => {
                const minValue =
                  getValues(`workerInstanceGroups.${index}.min`) || 1;
                return value >= 1 && value >= minValue;
              }}
            />
          </FormField>
        )}
      </Grid>

      {length > 1 && (
        <Button
          variant="icon"
          iconName="remove"
          onClick={() => remove(index)}
        />
      )}
    </Grid>
  );
};
