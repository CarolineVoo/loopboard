import "./Settings.css";
import { useState } from "react";
import ImageUpload from "../../components/common/ImageUpload/ImageUpload";
import PageHeader from "../../components/common/PageHeader/PageHeader";

function Settings() {
  const [image, setImage] = useState<File | null>();

  const saveSettings = () => {
    console.log(image);
  };

  return (
    <>
      <div className="settings">
        <PageHeader
          title="Settings"
          iconType="settings"
          ingress="Upload an image and create a Rapid Question to display on the big screen."
        />

        <div className="section">
          <h3>Slide upload image</h3>
          <ImageUpload onImageChange={setImage}></ImageUpload>
        </div>
        <div className="section">
          <h3>Slide rapid question</h3>
        </div>

        <button onClick={saveSettings}>Save</button>
      </div>
    </>
  );
}

export default Settings;
