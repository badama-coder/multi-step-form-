import { useRef } from "react";

type ImageUploadPreviewType = {
    file: File;
    triggerFile: ()=> void;
    removeFile: ()=>void;
}

export const ImageUploadPreview = ({file, triggerFile, removeFile}: ImageUploadPreviewType) => {
  const attachImage = (image:HTMLImageElement | null)=> {
    if (!image) return;
    const url = URL.createObjectURL(file);
    image.src = url;
    return ()=> URL.revokeObjectURL(url)
  };
  
    return (
    <div className="bg-[#110c1861]! border border-[#CAD5E2] rounded-lg flex p-5 gap-5">
        <img ref={attachImage} className="size-16 rounded-full  "/>
        <div className="flex flex-col justify-center gap-2">
          {file.name}
          <button onClick={triggerFile} className="text-xs border rounded-xl px-1">Choose another photo</button>
        </div>
        <button onClick={removeFile} className="ml-40 font-semibold text-lg">x</button>
    </div>
  )
}
