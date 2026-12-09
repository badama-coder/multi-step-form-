import { Field, FieldError, FieldLabel } from "../../ui/field";
import { Input } from "../../ui/input";
import {useController} from "react-hook-form";


export const PhoneNumberInput = ({control, name}: RegistrationFieldProps) => {
  const {field, fieldState} = useController({control, name});
  return (
    <Field className={fieldState.invalid ? "text-red-500 gap-2" : "gap-2"}>
        <FieldLabel htmlFor={name}>Phone number</FieldLabel>
        <Input id={field.name} {...field} className="h-11 bg-[#34253F]" placeholder="99112233"/>
        <FieldError>{fieldState.error?.message}</FieldError>
    </Field>
  )
}
