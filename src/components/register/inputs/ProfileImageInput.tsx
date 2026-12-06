import { Field, FieldError, FieldLabel } from "../../ui/field";
import { Input } from "../../ui/input";
import {useController} from "react-hook-form";

export const ProfileImageInput = ({control, name}: RegistrationFieldProps) => {
    const { field, fieldState} = useController({control, name});
  return (
    <Field>
        <FieldLabel htmlFor="password">Profile photo</FieldLabel>
        <input id={field.name} {...field}/>
        <FieldError>{fieldState.error?.message}</FieldError> 
        
    </Field>
  )
}
