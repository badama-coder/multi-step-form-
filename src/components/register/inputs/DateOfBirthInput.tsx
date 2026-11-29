import { Field, FieldError, FieldLabel } from "../../ui/field"
import { Input } from "../../ui/input"


export const DateOfBirthInput = ({control, name}: RegistrationFieldProps) => {
  return (
    <Field>
        <FieldLabel htmlFor="password">Date of birth</FieldLabel>
        <Input id="confirm-password" autoComplete="off" placeholder="Choose your birthday" />
        <FieldError>You must be 13 or older to join.</FieldError>
    </Field>
  )
}
