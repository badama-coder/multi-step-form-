
import { Field } from '../ui/field'
import { Button } from '../ui/button'

type FormSubmitSectionProps = {
  step: FormStep | 3 ;
  onBack: ()=> void;
  loading: boolean;
}

export const FormSubmitSection = ({step, onBack, loading}: FormSubmitSectionProps) => {
  const buttonText = step === 2 ? "Create my profile   →" : step===3 ? "Start over   →" : "Continue   →";
  const label = loading ? "Loading..." : buttonText;
  
  return (
    <div className='w-full'>
      <div className='flex items-baseline gap-3'>
      {step > 0 && step < 3 && <Button onClick={onBack} type='button' className="h-11 border border-[#90A1B9] bg-[#110c1861] hover:bg-[#34253F] ">←   Back</Button>}
      <Button type='submit' className="flex-1 bg-[#BE94FD] mt-1.5 h-11 text-[#261432] mb-4 hover:bg-[#BE94FD]">{label}</Button>
      </div>
      <div className="text-[10px] flex justify-center ">{step < 3 ? "Progress is saved when you click Continue." : ""}</div>
        
    </div>
  )
}
