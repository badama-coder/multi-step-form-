import { Field, FieldError, FieldLabel } from "../../ui/field";
import { Input } from "../../ui/input";
import {useController} from "react-hook-form";


export const EmailInput = ({control, name}: RegistrationFieldProps) => {
  const { field, fieldState} = useController({control, name})
  return (
    <Field className={fieldState.invalid ? "text-red-500 gap-2" : "gap-2"}>
      <FieldLabel htmlFor="username">Email</FieldLabel>
      <Input id={field.name} {...field} />
      <FieldError>{fieldState.error?.message}</FieldError>
    </Field>
  )
}
