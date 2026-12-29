import { useRef, useState } from "react";
import "./ImageUpload.css";
import Icon from "../Icon/Icon";

interface ImageUploadProps {
  onImageChange: (file: File | null) => void;
}

function ImageUpload({ onImageChange }: ImageUploadProps) {
  const [image, setImage] = useState<string | null>(null);
  const [fileInfo, setFileInfo] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const [isError, setIsError] = useState(false);

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Please select an image.");
      return;
    }

    if (file.size > 700 * 1024) {
      console.error("Image must be smaller than 700 KB.");
      setIsError(true);
      handleRemoveImage();
      return;
    }

    const imageUrl = URL.createObjectURL(file);
    setImage(imageUrl);
    setFileInfo(file);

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

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)}KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(1)}MB`;
  };

  const fileName = (name: string | undefined): string => {
    if (!name) return "";
    
    const extension = name.split(".").pop();
    const baseName = name.substring(0, name.lastIndexOf("."));

    return `${baseName.slice(0, 20)}.${extension}`;
  };

  function handleRemoveImage() {
    onImageChange(null);
    setImage(null);
  }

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
            setIsError(false);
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
        <div className="upload-item">
          <Icon name="file" color="muted" size={24} />
          <div>
            <p>{fileName(fileInfo?.name)}</p>
            <p className="byte">{fileInfo && formatFileSize(fileInfo.size)}</p>
          </div>
          <button className="btn-remove" onClick={() => handleRemoveImage()}>
            <Icon name="cross" color="muted" size={12} />
          </button>
        </div>
      )}

      {isError && (
        <div className="error">
          <p>Image must be smaller than 700 KB.</p>
        </div>
      )}
    </div>
  );
}

export default ImageUpload;
