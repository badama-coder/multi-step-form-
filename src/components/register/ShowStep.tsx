import { PersonalInfo } from "./PersonalInfo";
import { Security } from "./Security";
import { Profile } from "./Profile";
import { Successful } from "./Successful";

type ShowStepProps = {
    step: FormStep | 3;
} & StepComponentProps;

const stepComponents = [PersonalInfo, Security, Profile, Successful] as const;


export const ShowStep = ({step, form}: ShowStepProps)=>{
if(step===3){
    const Success = stepComponents[step];
    return <Success/>;
}

    const ActiveStep = stepComponents[step];
return (
    <div className="w-full">
        <ActiveStep form={form}/>
    </div>
  )
};

