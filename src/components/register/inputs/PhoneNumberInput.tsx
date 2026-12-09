import { Field, FieldError, FieldLabel } from "../../ui/field"
import { Input } from "../../ui/input"


export const PhoneNumberInput = ({control, name}: RegistrationFieldProps) => {
  return (
    <Field>
        <FieldLabel htmlFor="password">Phone number</FieldLabel>
        <Input id="password" autoComplete="off" placeholder="99112233" className="h-11"/>
        <FieldError>This appears on invoices and emails.</FieldError>
    </Field>
  )
}
