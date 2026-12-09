import { Field, FieldDescription, FieldError, FieldLabel } from "../../ui/field";
import { Input } from "../../ui/input";
import {useController} from "react-hook-form";


export const PasswordInput = ({control, name}: RegistrationFieldProps) => {
  const { field, fieldState} = useController({control, name})
  const isConfirm = field.name === "confirmPassword";  
  return (
    <Field className={fieldState.invalid ? "text-red-500 gap-2" : "gap-2"}>
          <FieldLabel htmlFor="password" className="font-bold">{isConfirm ? "Confirm password" : "Password"}</FieldLabel>
          <Input id={field.name} {...field} placeholder={isConfirm ? "Enter your password again" : "Create a strong password"} className="h-11 "/>
          <FieldError>{fieldState.error?.message}</FieldError>
        </Field>
  )
}
