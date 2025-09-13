import { Select, type SelectProps } from "@cloudscape-design/components";
import { Control, Controller, FieldPath, FieldValues } from "react-hook-form";

interface ControlledSelectProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> {
  control: Control<TFieldValues>;
  name: TName;
  options?: SelectProps.Option[];
  placeholder?: string;
  empty?: string;
  triggerVariant?: SelectProps.TriggerVariant;
  disabled?: boolean;
  errorText?: string;
}

export function ControlledSelect<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>({
  control,
  name,
  options = [],
  placeholder,
  empty,
  triggerVariant,
  disabled,
  errorText,
}: ControlledSelectProps<TFieldValues, TName>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange, onBlur } }) => (
        <Select
          triggerVariant={triggerVariant}
          options={options}
          selectedOption={
            options.find((option) => option.value === value) || null
          }
          onChange={({ detail }) => onChange(detail.selectedOption?.value)}
          onBlur={onBlur}
          placeholder={placeholder}
          empty={empty}
          disabled={disabled}
          errorText={errorText}
        />
      )}
    />
  );
}
