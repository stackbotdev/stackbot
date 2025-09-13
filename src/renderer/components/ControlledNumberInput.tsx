import { Input } from "@cloudscape-design/components";
import { Control, Controller, FieldPath, FieldValues } from "react-hook-form";

interface ControlledNumberInputProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
> {
  control: Control<TFieldValues>;
  name: TName;
  placeholder?: string;
  disabled?: boolean;
  min?: number;
  max?: number;
  step?: number;
  validation?: (value: number) => boolean;
  onValueChange?: (value: number) => void;
}

export function ControlledNumberInput<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>
>({
  control,
  name,
  placeholder,
  disabled = false,
  min,
  max,
  step = 1,
  validation,
  onValueChange,
}: ControlledNumberInputProps<TFieldValues, TName>) {
  const defaultValidation = (value: number): boolean => {
    if (isNaN(value)) return false;
    if (min !== undefined && value < min) return false;
    if (max !== undefined && value > max) return false;
    return true;
  };

  const validateValue = validation || defaultValidation;

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange, onBlur } }) => (
        <Input
          type="number"
          value={String(value || "")}
          onChange={({ detail }) => {
            const numValue = parseInt(detail.value, 10);
            if (validateValue(numValue)) {
              onChange(numValue);
              onValueChange?.(numValue);
            }
          }}
          onBlur={onBlur}
          placeholder={placeholder}
          disabled={disabled}
          step={step}
        />
      )}
    />
  );
}
