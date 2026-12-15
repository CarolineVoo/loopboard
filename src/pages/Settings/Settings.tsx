import { useState } from "react";
import ImageUpload from "../../components/common/image-upload/ImageUpload";
import './Settings.css';

function Settings() {
  const [image, setImage] = useState<File | null>();

  const saveSettings = () => {
    console.log(image);
  };

  return (
    <>
      <h1>Settings</h1>
      <div className="section">
        <h3>Slide upload image</h3>
        <ImageUpload onImageChange={setImage}></ImageUpload>
      </div>
      <div className="section">
        <h3>Slide rapid question</h3>
        
      </div>

      <button onClick={saveSettings}>Save</button>
    </>
  );
}

export default Settings;
