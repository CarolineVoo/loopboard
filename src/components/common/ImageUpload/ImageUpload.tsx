import { useRef, useState } from "react";
import "./ImageUpload.css";
import Icon from "../Icon/Icon";

interface ImageUploadProps {
  onImageChange: (file: File | null) => void;
}

function ImageUpload({ onImageChange }: ImageUploadProps) {
  const [image, setImage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Please select an image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image must be smaller than 5MB.");
      return;
    }

    const imageUrl = URL.createObjectURL(file);
    setImage(imageUrl);

    onImageChange(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];

    if (file) {
      handleFile(file);
    }
  };

  return (
    <div className="image-upload">
      <div
        className={`upload ${isDragging ? "dragging" : ""}`}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
      >
        <input
          hidden
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files?.[0];

            if (file) {
              handleFile(file);
            }
          }}
        />

        {image ? (
        <img src={image} alt="Preview" />
      ) : (
         <div className="upload-content">
          <Icon name="upload" size={75} className="icon-upload" />
          <p className="text">Click to upload or frag and drop</p>
          <p className="ingress">JPG, PNG or WEBP &#x2022; Max 5MB</p>
        </div>
      )}
      </div>

      {image && (
        <div className="upload-item" onClick={() => setImage(null)}>
          {/* <img src={image} alt="Preview" /> */}
        </div>
      )}
    </div>
  );
}

export default ImageUpload;
