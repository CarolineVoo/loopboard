interface ImageUploadProps {
  onImageChange: (file: File | null) => void;
}

function ImageUpload({ onImageChange }: ImageUploadProps) {

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (!event?.target?.files?.length) {
      return;
    }

    const file = event.target.files[0];

    if (file) {
      onImageChange(file);
    }
  };

  return (
    <div>
      <input type="file" accept="image/*" onChange={handleImageChange} />
    </div>
  );
}

export default ImageUpload;
