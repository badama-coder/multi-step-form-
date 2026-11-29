import type { RegisterValues } from "@/schemas";
import type { Control, FieldPath } from "react-hook-form";
import {registrationSchema} from "@/src/schema/register.schema";
import {z} from "zod";
import { UseFormReturn, Control } from "react-hook-form"



declare global {
  type FormStep = 0 | 1 | 2;

  type RegisterValues = z.infer<typeof registrationSchema>;
  type StepComponentProps = {form:UseFormReturn<RegisterValues>}
  type RegistrationFieldProps = {control: Control<RegisterValues>; name: T}

  type UploadResult = { url: string };

  type ApiError = { error: string };

  type UploadedImageType = {
    file: File;
    result: UploadResult;
  };

  type RegistrationFieldProps<Name extends FieldPath<RegisterValues>> = { control: Control<RegisterValues>; name: Name };
}