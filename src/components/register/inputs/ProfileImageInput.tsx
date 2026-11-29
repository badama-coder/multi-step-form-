import { Field, FieldError, FieldLabel } from "../../ui/field"
import { Input } from "../../ui/input"

export const ProfileImageInput = ({control, name}: RegistrationFieldProps) => {
  return (
    <Field>
        <FieldLabel htmlFor="password">Profile photo</FieldLabel>
        <input type="file" name="" id=""/>
        <FieldError>You must be 13 or older to join.</FieldError>
    </Field>
  )
}
