import { CloudUpload } from "lucide-react";

type ImageUploadType = {
    triggerFile: ()=> void;
};


export const ImageUpload = ({triggerFile}: ImageUploadType) => {
    
  return (
    <div onClick={triggerFile} className="w-full border border-dashed border-[#E2E8F0] rounded-lg flex flex-col justify-center items-center cursor-pointer py-5">
      <div className="bg-[#34253F] rounded-full flex justify-center items-center size-10">

        <CloudUpload className="text-[#C5A6FF]"/>
      </div>
      <div className="font-bold mt-1.5 text-[#C5A6FF]">Choose a photo</div>
      <div className="text-[11px] mt-2">JPG, PNG or WebP · Up to 5 MB</div>
      </div>
  )
}
