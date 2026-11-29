import { Field, FieldError, FieldLabel } from "../../ui/field"
import { Input } from "../../ui/input"


export const EmailInput = ({control, name}: RegistrationFieldProps) => {
  return (
    <Field>
      <FieldLabel htmlFor="username">Email</FieldLabel>
      <Input id="username" autoComplete="off" aria-invalid />
      <FieldError>Choose another username.</FieldError>
    </Field>
  )
}
