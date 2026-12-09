"use client";

import { Card, CardContent } from "@/src/components/ui/card";
import { Stepper } from "./stepper/Stepper";
import { useState, useEffect } from "react";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import { FormSubmitSection } from "./FormSubmitSection";
import { ShowStep} from "./ShowStep"
import { registrationSchema } from "@/src/schema/register.schema";
import { defaults, fields } from "@/src/constants";
import { saveDraft, loadDraft, deleteDraft } from "@/src/lib/ local-storage";
import { saveValues, uploadImage } from "@/src/lib/cloud-storage";



export function Mainform() {
  const form = useForm<RegisterValues>(
    { resolver: zodResolver(registrationSchema),
      mode: "onChange",
      defaultValues: defaults,
    }
  )
  const [step, setStep] = useState<FormStep | 3>(0);
  
  const submit = async (values:RegisterValues) => {
    const uploadedImage = values.profileImage;
    const imagePathname = await uploadImage(uploadedImage);
    const {email, firstName, lastName, phoneNumber, dateOfBirth} = values;
    await saveValues({email, firstName, lastName, phoneNumber, dateOfBirth, profileImage: imagePathname});
    deleteDraft();
    form.reset(defaults);
    setStep(3);
  };
  const startOver = () => {
    setStep(0)
  }

  const handleBack = ()=> {
    const previousStep = step === 2 ? 1 : 0;
    setStep(previousStep);
  };
  
  useEffect(()=>{
    const savedValues = loadDraft();
    if (savedValues) {
      form.reset({...defaults,...savedValues.values});
      setStep(savedValues.step);
    }
  }, [])

  const handleSubmit = async (event:React.SubmitEvent<HTMLFormElement>)=> {
    event.preventDefault();
    if (step===3) return startOver();
    if (step===2) return form.handleSubmit(submit)(event);
    const valid = await form.trigger(fields[step], {shouldFocus: true});
    if (!valid) return;

    const nextStep = step === 0 ? 1 : 2;
    saveDraft(nextStep, form.getValues());
    setStep(nextStep);
  };
  
  return (
    <Card className="relative sm:w-136 bg-transparent text-[#F8FAFC] border border-[#FFFFFF1F] px-5">
        <form onSubmit={handleSubmit}>
          <Stepper step={step + 1} />
           
          <ShowStep step={step} form={form}/>

          <FormSubmitSection step={step} onBack={handleBack} loading={form.formState.isSubmitting} />

        </form>
    </Card>
  );
}
