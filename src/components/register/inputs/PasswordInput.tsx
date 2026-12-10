import { Lock, Eye, EyeOff } from "lucide-react";
import { Field, FieldDescription, FieldError, FieldLabel } from "../../ui/field";
import { Input } from "../../ui/input";
import {useController} from "react-hook-form";
import { useState } from "react";


export const PasswordInput = ({control, name}: RegistrationFieldProps) => {
  const { field, fieldState} = useController({control, name})
  const isConfirm = field.name === "confirmPassword"; 
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Field className={fieldState.invalid ? "text-red-500 gap-2" : "gap-2"}>
          <FieldLabel htmlFor="password" className="font-bold">{isConfirm ? "Confirm password" : "Password"}</FieldLabel>
          <div className="relative">
            <Lock className="absolute top-1/2 -translate-y-1/2 left-3 size-4 text-[#989da5]"/>
            <Input id={field.name} {...field} type={showPassword ? "text": "password"} placeholder={isConfirm ? "Enter your password again" : "Create a strong password"} className="h-11 pl-9 bg-[#110c1861]!"/>
            <button type="button" onClick={()=> setShowPassword(!showPassword)} className="absolute top-1/2 -translate-y-1/2 right-3">
              {showPassword? <EyeOff className="size-4"/> : <Eye className="size-4"/>}
            </button>
          </div>
          <FieldError>{fieldState.error?.message}</FieldError>
        </Field>
  )
}
