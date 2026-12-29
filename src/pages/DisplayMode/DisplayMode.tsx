import { useEffect, useState } from "react";
import "./DisplayMode.css";
import { subscribeToContent } from "../../services/contentServices";
import { getRapidQuestion } from "../../services/rapidQuestionService";
import type { RapidQuestion } from "../../interfaces/rapidQuestion";
import ImageSlide from "../../components/slides/ImageSlide";
import RapidQuestionSlide from "../../components/slides/RapidQuestionSlide";
import {
  setActiveSlide,
  subscribeToDisplay,
} from "../../services/displayServices";
import Loading from "../../components/common/Loading/Loading";
import { useNavigate } from "react-router-dom";

export type SlideType = "image" | "rapidQuestion";

function DisplayMode() {
  const navigate = useNavigate();
  const [activeSlide, setActiveSlideState] = useState<SlideType | null>(null);

  const [image, setImage] = useState<string | null>(null);
  const [rapidQuestion, setRapidQuestion] = useState<RapidQuestion | null>(
    null,
  );

  const [isLoading, setIsLoading] = useState(true);
  const [isDisplayLoading, setIsDisplayLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = subscribeToContent(async (content) => {
      try {
        setImage(content?.image ?? null);

        if (content?.activeQuestionId) {
          const question = await getRapidQuestion(content.activeQuestionId);
          setRapidQuestion(question);
        } else {
          setRapidQuestion(null);
        }
      } catch (error) {
        console.error("Failed to fetch content:", error);
      } finally {
        setIsLoading(false);
      }
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    const unsubscribe = subscribeToDisplay((slide) => {
      setActiveSlideState(slide);
      setIsDisplayLoading(false);
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    if (isLoading || isDisplayLoading) return;

    const isActiveSlideAvailable =
      (activeSlide === "image" && image) ||
      (activeSlide === "rapidQuestion" && rapidQuestion);

    if (isActiveSlideAvailable) return;

    const defaultSlide: SlideType | null = image
      ? "image"
      : rapidQuestion
        ? "rapidQuestion"
        : null;

    setActiveSlide(defaultSlide).catch((error) => {
      console.error("Failed to set default slide:", error);
    });
  }, [image, rapidQuestion, activeSlide, isDisplayLoading, isLoading]);

  useEffect(() => {
    const handleKeyDown = async (event: KeyboardEvent) => {
      if (event.code == "Escape") {
        navigate("/home");
        return;
      }

      if (event.code !== "Space" || event.repeat) return;

      event.preventDefault();

      if (isLoading || isDisplayLoading) return;

      if (!image || !rapidQuestion) return;

      const nextSlide: SlideType =
        activeSlide === "image" ? "rapidQuestion" : "image";

      try {
        await setActiveSlide(nextSlide);
      } catch (error) {
        console.error("Failed to change slide:", error);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [image, rapidQuestion, activeSlide, isDisplayLoading, isLoading]);

  function handleExit(): void {
    navigate("/home");
  }

  async function handleNextSlide() {
    const nextSlide: SlideType =
      activeSlide === "image" ? "rapidQuestion" : "image";

    try {
      await setActiveSlide(nextSlide);
    } catch (error) {
      console.error("Failed to change slide:", error);
    }
  }

  return (
    <div className="display-mode">
      {activeSlide === "image" && image && <ImageSlide image={image} />}
      {activeSlide === "rapidQuestion" && rapidQuestion && (
        <div className="question-mode">
          <RapidQuestionSlide question={rapidQuestion} isInteractive={true} />
        </div>
      )}
      <div className="display-navigation">
        <button onClick={handleExit}>↙ Exit</button>
        <button onClick={handleNextSlide}>Next → </button>
      </div>
      <Loading isLoading={isLoading} />
    </div>
  );
}

export default DisplayMode;
