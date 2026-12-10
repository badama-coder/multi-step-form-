import { Phone } from "lucide-react";
import { Field, FieldError, FieldLabel } from "../../ui/field";
import { Input } from "../../ui/input";
import {useController} from "react-hook-form";


export const PhoneNumberInput = ({control, name}: RegistrationFieldProps) => {
  const {field, fieldState} = useController({control, name});
  return (
    <Field className={fieldState.invalid ? "text-red-500 gap-2" : "gap-2"}>
        <FieldLabel htmlFor={name} className="font-bold">Phone number</FieldLabel>
        <div className="relative">
          <Phone className="absolute top-1/2 -translate-y-1/2 left-3 size-4 text-[#989da5]"/>
          <Input id={field.name} {...field} className="h-11 pl-9 bg-[#110c1861]!" placeholder="99112233"/>
        </div>
        <FieldError>{fieldState.error?.message}</FieldError>
    </Field>
  )
}
