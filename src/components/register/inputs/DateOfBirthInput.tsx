import { Field, FieldError, FieldLabel } from "../../ui/field";
import { Input } from "../../ui/input";
import {useController} from "react-hook-form";
import { Calendar } from "../../ui/calendar";
import { Popover, PopoverContent, PopoverTrigger, } from "../../ui/popover";
import { useState } from "react";
import { Button } from "../../ui/button";


export const DateOfBirthInput = ({control, name}: RegistrationFieldProps) => {
    const { field, fieldState} = useController({control, name});
    const [date, setDate] = useState<Date | undefined>(new Date())
  return (
    <Field>
        <FieldLabel htmlFor="password">Date of birth</FieldLabel>
        <Popover>
          <PopoverTrigger render={<Button id={field.name} {...field} variant={"outline"} data-empty={!date} className="h-11"/>} />
          <PopoverContent className="bg-[#34253F] text-white w-fit">
            <Calendar mode="single"
              selected={date}
              onSelect={setDate}
              defaultMonth={date}
              className=""
              captionLayout="dropdown" />
          </PopoverContent>        
        </Popover>
        

        <FieldError>{fieldState.error?.message}</FieldError> 
        <FieldError className="text-white">You must be 13 or older to join.</FieldError>
    </Field>
  )
}
