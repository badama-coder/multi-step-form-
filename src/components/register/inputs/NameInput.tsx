import { Input } from "@/src/components/ui/input";
import { Field, FieldError, FieldLabel } from "../../ui/field";
import {useController} from "react-hook-form";


export const NameInput = ({control, name}: RegistrationFieldProps) => {
  const { field, fieldState} = useController({control, name})
  const isFirstName = field.name === "firstName";  


  return (
   <Field className={fieldState.invalid ? "text-red-500 gap-2" : "gap-2"}>
      <FieldLabel htmlFor="username" className="font-bold ">{isFirstName ? "First name" : "Last Name"}</FieldLabel>
      <Input id={field.name} {...field} className="h-11 bg-[#34253F]" />
      <FieldError >{fieldState.error?.message}</FieldError>
   
   </Field>
  )
}
