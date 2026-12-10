import { Input } from "@/src/components/ui/input";
import { Field, FieldError, FieldLabel } from "../../ui/field";
import {useController} from "react-hook-form";
import { User } from "lucide-react";


export const NameInput = ({control, name}: RegistrationFieldProps) => {
  const { field, fieldState} = useController({control, name})
  const isFirstName = field.name === "firstName";  


  return (
   <Field className={fieldState.invalid ? "text-red-500 gap-2" : "gap-2"}>
      <FieldLabel htmlFor="username" className="font-bold ">
        {isFirstName ? "First name" : "Last Name"}</FieldLabel>
      <div className="relative">
        <User className="absolute top-1/2 -translate-y-1/2 left-3 size-4 text-[#989da5]"/>
        <Input id={field.name} {...field} className="h-11 pl-9 bg-[#110c1861]!" placeholder={isFirstName ? "e.g. Alex" : "e.g. Morgan"}/>
      </div>
      <FieldError >{fieldState.error?.message}</FieldError>
   
   </Field>
  )
}
