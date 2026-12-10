import { Field, FieldError, FieldLabel } from "../../ui/field";
import {useController} from "react-hook-form";
import { ImageUploadPreview } from "./ImageUploadPreview";
import { ImageUpload } from "./ImageUpload";
import { useRef } from "react";

export const ProfileImageInput = ({control, name}: RegistrationFieldProps) => {
    const { field, fieldState} = useController({control, name});
    const inputRef = useRef<HTMLInputElement>(null);

    const {onChange, value} = field;
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) return;
      onChange(file);
      event.target.value = "";
    }
    const removeFile = ()=> {
        onChange(undefined)
    };
    const triggerFile = () => {
      inputRef.current?.click();
    };
  return (
    <Field className={fieldState.invalid ? "text-red-500 gap-2" : "gap-2"}>
        <FieldLabel htmlFor={field.name} className="font-bold">Profile photo</FieldLabel>
        <input ref={inputRef} type="file" onChange={handleChange} hidden/>
        {value? <ImageUploadPreview file={value} triggerFile={triggerFile} removeFile={removeFile}/> : <ImageUpload triggerFile={triggerFile}/>}

        <FieldError>{fieldState.error?.message}</FieldError> 
        
    </Field>
  )
}
