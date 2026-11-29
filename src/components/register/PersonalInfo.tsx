import { CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Field } from "../ui/field";
import { NameInput } from "./inputs/NameInput";
import { EmailInput } from "./inputs/EmailInput";

export const PersonalInfo = ({form}:StepComponentProps ) => {
  return (
    <div>
        <CardHeader>
            <CardTitle className="text-xs font-bold">STEP 1 OF 3</CardTitle>
            <CardTitle className="text-3xl font-bold">Let’s start with you.</CardTitle>
            <CardDescription className="text-xs text-[#FAF5FF]">A few details to make this space your own.</CardDescription>
        </CardHeader>
      <CardContent>
          <div className="flex flex-col gap-4 py-4">
            <NameInput control={form.control} name="firstName"/>
            <NameInput control={form.control} name="lastName"/>
          </div>
            <EmailInput control={form.control} name="email"/>
      </CardContent>
    </div>
  )
}
