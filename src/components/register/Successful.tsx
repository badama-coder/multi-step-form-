import { Check } from "lucide-react";
import { Button } from "../ui/button";

export const Successful = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-3 text-lg text-white py-8">
        <div className="flex items-center justify-center size-10 rounded-full border-4 border-[#C5A6FF]">
          <Check strokeWidth={4} className="text-[#C5A6FF]"></Check>
        </div>
        <div className="text-[30px] ">You’re all set!</div>
        <div className="text-sm">Your profile has been created.</div>
    </div>
  )
}
