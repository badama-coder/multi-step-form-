import {Field, FieldLabel, FieldError, FieldGroup, } from "@/src/components/ui/field";
import { Input } from "../ui/input";
import { CardDescription, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Button } from "../ui/button";
import { PasswordInput } from "./inputs/PasswordInput";

export const Security = ({form}:StepComponentProps ) => {
  return (
        <div>
            <div className="py-2 flex flex-col gap-2">
                <CardTitle className="text-xs font-bold">STEP 2 OF 3</CardTitle>
                <CardTitle className="text-4xl font-bold">Keep it just yours.</CardTitle>
                <CardDescription className="text-sm text-[#FAF5FF]">A strong password for everything that’s ahead.</CardDescription>
            </div>
            <div className="space-y-3 py-5">
                <PasswordInput control={form.control} name="password"/>
                <PasswordInput control={form.control} name="confirmPassword"/>
            </div>
        </div>
  )
}
