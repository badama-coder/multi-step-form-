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
    <div>
        <img ref={attachImage} className="size-16 "/>
        <button onClick={triggerFile}>Choose again</button>
        <button onClick={removeFile}>X</button>
    </div>
  )
}
