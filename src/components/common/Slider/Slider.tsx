import "./Slider.css";
import Icon from "../Icon/Icon";
import Button from "../Button/Button";
import { useNavigate } from "react-router-dom";
import type { RapidQuestion } from "../../../interfaces/rapidQuestion";
import { useState, type ReactNode } from "react";
import ImageSlide from "../../slides/ImageSlide";
import ImageMountain from "../../../assets/images/purple-mountain.jpg";
import RapidQuestionSlide from "../../slides/RapidQuestionSlide";

interface SliderProps {
  image: string | null;
  rapidQuestion: RapidQuestion | null;
}

function Slider({ image, rapidQuestion }: SliderProps) {
  const navigate = useNavigate();

  const slides: ReactNode[] = [];

  const [activeIndex, setActiveIndex] = useState(0);

  const isImageActive = !!image && activeIndex === 0;

  const isQuestionActive = !!rapidQuestion && activeIndex === (image ? 1 : 0);

  if (image) {
    slides.push(<ImageSlide image={image} />);
  }

  if (rapidQuestion) {
    slides.push(
      <RapidQuestionSlide question={rapidQuestion} isInteractive={false} />,
    );
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  const handlePrevious = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="slider">
      {slides.length > 0 ? (
        <>
          <div className="slider-carousel">
            <button className="btn-slider left" onClick={handlePrevious}>
              <Icon
                name="arrowLeft"
                color="inverse"
                size={20}
                className="icon-arrow"
              />
            </button>
            <div className="slider-container">
              <div className="slider-content">
                {slides[activeIndex]}
                <span className="slider-page">{`${activeIndex + 1}/${slides.length}`}</span>
              </div>
              <div className="slider-active">
                <div
                  className={`active-item ${isImageActive ? "active" : ""} ${!image ? "inactive" : ""}`}
                >
                  <img src={ImageMountain} alt="mountain" />
                  <div className="active-content">
                    <Icon name="image" color="inverse" size={28} />
                    <p className="active-title">Image Slide</p>
                  </div>
                </div>
                <div
                  className={`active-item ${isQuestionActive ? "active" : ""} ${!rapidQuestion ? "inactive" : ""}`}
                >
                  <div className="question-illustration">
                    <span className="question-strip"></span>
                    <span className="question-strip"></span>
                  </div>
                  <div className="active-content">
                    <Icon name="question" color="inverse" size={30} />
                    <div>
                      <p className="active-title">Rapid Question</p>
                      <p className="active-description">Would you rather?</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <button className="btn-slider right" onClick={handleNext}>
              <Icon
                name="arrowRight"
                color="inverse"
                size={20}
                className="icon-arrow"
              />
            </button>
          </div>
        </>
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
