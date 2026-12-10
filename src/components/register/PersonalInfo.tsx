import { CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/card";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import { Field } from "../ui/field";
import { NameInput } from "./inputs/NameInput";
import { EmailInput } from "./inputs/EmailInput";

export const PersonalInfo = ({form}:StepComponentProps ) => {
  return (
    <div>
        <div className="py-2 flex flex-col gap-2">
            <div className="text-xs font-bold text-[#BE94FD]">STEP 1 OF 3</div>
            <div className="text-3xl font-bold">Let’s start with you.</div>
            <div className="text-xs text-[#FAF5FF]">A few details to make this space your own.</div>
        </div>
        
        <div className="py-1.5">
          <div className="flex gap-5 py-5">
            <NameInput control={form.control} name="firstName"/>
            <NameInput control={form.control} name="lastName"/>
          </div>
            <EmailInput control={form.control} name="email"/>
            <p className="mt-5 text-xs">A little connection starts with the right address.</p>
        </div>
    </div>
  )
}
