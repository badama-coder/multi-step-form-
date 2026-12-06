import { Field, FieldError, FieldLabel } from "../../ui/field";
import { Input } from "../../ui/input";
import {useController} from "react-hook-form";


export const DateOfBirthInput = ({control, name}: RegistrationFieldProps) => {
    const { field, fieldState} = useController({control, name})
  return (
    <Field>
        <FieldLabel htmlFor="password">Date of birth</FieldLabel>
        <Input id={field.name} {...field} placeholder="Choose your birthday" />
        <FieldError>{fieldState.error?.message}</FieldError> 
        <FieldError className="text-white">You must be 13 or older to join.</FieldError>
    </Field>
  )
}
