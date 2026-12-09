import { Field, FieldError, FieldLabel } from "../../ui/field";
import { Input } from "../../ui/input";
import {useController} from "react-hook-form";
import { Calendar } from "../../ui/calendar";
import { Popover, PopoverContent, PopoverTrigger, } from "../../ui/popover";
import { useState } from "react";
import { Button } from "../../ui/button";
import { format, parseISO, startOfToday, subYears } from "date-fns";
import { ChevronDownIcon } from "lucide-react";

const MIN_AGE = 13;
const latestBirthDate = () => subYears(startOfToday(), MIN_AGE);


export const DateOfBirthInput = ({control, name}: RegistrationFieldProps) => {
    const { field: { ref: inputRef, value, onChange, onBlur }, fieldState} = useController({control, name});
    const [open, setOpen]= useState(false);

    const handleOpenChange = (value: boolean) => {
    setOpen(value);
    if (!value) onBlur();
  };

    const handleSelect = (date: Date | undefined) => {
    onChange(date ? format(date, "yyyy-MM-dd") : "");
    onBlur();
    setOpen(false);
  };
    
  const isDateDisabled = (date: Date) => {
    return date > latestBirthDate() || date < new Date(1900, 0);
  };

  return (
    <Field>
        <FieldLabel htmlFor={name}>Date of birth</FieldLabel>
        <Popover open={open} onOpenChange={handleOpenChange}>
            <PopoverTrigger render={<Button type="button" id={name} ref={inputRef} className="w-53 h-11 border border-[#CAD5E2] justify-between text-left font-normal">{value ? format(parseISO(value), "MMMM d, yyyy") : <span>Choose your birthday</span>}</Button>} />
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                autoFocus
                mode="single"
                captionLayout="dropdown"
                onSelect={handleSelect}
                disabled={isDateDisabled}
                endMonth={latestBirthDate()}
                startMonth={new Date(1900, 0)}
                selected={value ? parseISO(value) : undefined}
                defaultMonth={value ? parseISO(value) : latestBirthDate()}
              />
            </PopoverContent>
        </Popover>
        

        <FieldError>{fieldState.error?.message}</FieldError> 
        <FieldError className="text-white">You must be 13 or older to join.</FieldError>
    </Field>
  )
}
