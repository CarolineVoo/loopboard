
import "./ImageSlide.css";

function ImageSlide({ image }: { image: string }) {
  return (
    <div className="image-slide">
      <img src={image} />
    </div>
  );
}

export default ImageSlide;
