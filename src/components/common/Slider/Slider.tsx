import "./Slider.css";
import Icon from "../Icon/Icon";
import Button from "../Button/Button";
import { useNavigate } from "react-router-dom";
import type { RapidQuestion } from "../../../interfaces/rapidQuestion";
import { useEffect, useState, type ReactNode } from "react";
import ImageSlide from "../../slides/ImageSlide";

interface SliderProps {
  image: string | null;
  rapidQuestion: RapidQuestion | null;
}

function Slider({ image, rapidQuestion }: SliderProps) {
  const navigate = useNavigate();

  const [activeIndex, setActiveIndex] = useState(0);
  const slides: ReactNode[] = [];

  if (image) {
    slides.push(<ImageSlide image={image} />);
  }

  if (rapidQuestion) {
  }

  return (
    <div className="slider">
      {slides.length > 0 ? (
        <div className="wrapper">
          <button className="btn-slider">
            <Icon name="arrowLeft" color="inverse" />
          </button>
          <div className="slider-content">{slides[0]}</div>
          <button className="btn-slider">
            <Icon name="arrowRight" color="inverse" />
          </button>
        </div>
      ) : (
        <div className="empty-slide">
          <Icon name="image" size={80} />
          <p className="title">No content yet</p>
          <p className="description">
            Add an image or rapid question to get started
          </p>
          <Button className="btn-settings" onClick={() => navigate("/content")}>
            <Icon name="settings" color="inverse" size={20} />
            Add content
          </Button>
        </div>
      )}
    </div>
  );
}

export default Slider;
