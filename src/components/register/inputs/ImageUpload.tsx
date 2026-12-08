
type ImageUploadType = {
    triggerFile: ()=> void;
};


export const ImageUpload = ({triggerFile}: ImageUploadType) => {
    
  return (
    <div onClick={triggerFile}>ImageUpload</div>
  )
}
