import { Field, FieldError, FieldLabel } from "../../ui/field";
import { Input } from "../../ui/input";
import {useController} from "react-hook-form";
import { Calendar } from "../../ui/calendar";
import { Popover, PopoverContent, PopoverTrigger, } from "../../ui/popover";
import { useState } from "react";
import { Button } from "../../ui/button";
import { format, parseISO, startOfToday, subYears } from "date-fns";
import { Calendar1, Calendar1Icon, CalendarIcon, ChevronDownIcon } from "lucide-react";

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
        <FieldLabel htmlFor={name} className="font-bold">Date of birth</FieldLabel>
        <Popover open={open} onOpenChange={handleOpenChange}>
            <PopoverTrigger render={<Button type="button" id={name} ref={inputRef} className=" h-11 border border-[#CAD5E2] text-left text-[#FAF5FF] justify-start gap-3 bg-[#110c1861]!"><CalendarIcon className="size-4 text-[#989da5]" /> {value ? format(parseISO(value), "MMMM d, yyyy") : <span className="text-[#989da5] text-sm">Choose your birthday</span>}</Button>} />
            <PopoverContent className="w-auto p-0 bg-[#34253F] border border-[#CAD5E2] rounded text-white" align="start">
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
        <FieldError className="text-xs text-[#FAF5FF]">You must be 13 or older to join.</FieldError>
    </Field>
  )
}
