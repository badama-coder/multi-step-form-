import { Field, FieldDescription, FieldError, FieldLabel } from "../../ui/field"
import { Input } from "../../ui/input"


export const PasswordInput = ({control, name}: RegistrationFieldProps) => {
  return (
    <Field>
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <Input id="password" type="password" placeholder="••••••••" />
          <FieldError></FieldError>
        </Field>
  )
}
