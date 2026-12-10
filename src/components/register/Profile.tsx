import {Field, FieldLabel, FieldGroup, } from "@/src/components/ui/field";
import { Input } from "../ui/input";
import { CardDescription, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Button } from "../ui/button";
import { PhoneNumberInput } from "./inputs/PhoneNumberInput";
import { DateOfBirthInput } from "./inputs/DateOfBirthInput";
import { ProfileImageInput } from "./inputs/ProfileImageInput";


export const Profile = ({form}:StepComponentProps ) => {
    
  return (
        <div>
            <div className="py-2 flex flex-col gap-2">
                <CardTitle className="text-xs font-bold text-[#BE94FD]">STEP 3 OF 3</CardTitle>
                <CardTitle className="text-3xl font-bold">Make yourself at home.</CardTitle>
                <CardDescription className="text-xs text-[#FAF5FF]">The finishing touches. A little personality goes a long way.</CardDescription>
            </div>
            <div className="space-y-5 py-6">
                <PhoneNumberInput  control={form.control} name="phoneNumber"/>
                <DateOfBirthInput  control={form.control} name="dateOfBirth"/>
                <ProfileImageInput control={form.control} name="profileImage"/>
            </div>
        </div>
  )
}
