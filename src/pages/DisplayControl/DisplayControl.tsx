import "./DisplayControl.css";
import PageHeader from "../../components/common/PageHeader/PageHeader";
import Icon from "../../components/common/Icon/Icon";
import Button from "../../components/common/Button/Button";
import RadioCard from "../../components/common/RadioCard/RadioCard";
import { useEffect, useState } from "react";
import Loading from "../../components/common/Loading/Loading";
import { setActiveSlide, subscribeToDisplay } from "../../services/displayServices";
import type { SlideType } from "../DisplayMode/DisplayMode";

function DisplayControl() {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [activeSlide, setActiveSlideState] = useState<SlideType | null>(null);

  useEffect(() => {
    const fetchDisplay = () => {
      try {
        subscribeToDisplay((slide) => {
          setActiveSlideState(slide);
        });
      } catch (error) {
        console.error("Failed to fetch display slides:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDisplay();
  }, []);

  useEffect(() => {
    const handleActiveSlide = async () => {
      try {
        await setActiveSlide(activeSlide);
      } catch (error) {
        console.error("Failed to change slide:", error);
      }
    };

    handleActiveSlide();
  }, [activeSlide]);

  return (
    <div className="display-control">
      <PageHeader
        title="Display Control"
        iconType="desktop"
        ingress="Controls what's shown on the big screen and manage slide behavior remotely."
      />

      <div className="section-live">
        <div
          className={`live-content ${activeSlide === "image" ? "active" : ""}`}
        >
          <div className="header">
            {activeSlide === "image" && <div className="live-tag">LIVE</div>}
            <Icon name="image" size={36} />
            <div className="content">
              <h2>Image Slide</h2>
              <p className="ingress">The uploaded image from Content.</p>
            </div>
          </div>
          <div className="illustration">
            <Icon name="imageMountain" size={140} />
          </div>
        </div>
        <div
          className={`live-content ${activeSlide === "rapidQuestion" ? "active" : ""}`}
        >
          <div className="header">
            {activeSlide === "rapidQuestion" && (
              <div className="live-tag">LIVE</div>
            )}
            <Icon name="question" size={36} />
            <div className="content">
              <h2>Rapid Question</h2>
              <p className="ingress">The current question from Content.</p>
            </div>
          </div>
          <div className="illustration">
            <Icon name="question" size={50} className="icon-question" />
            <div className="question-dummy"></div>
            <div className="question-dummy"></div>
          </div>
        </div>
      </div>

      <div className="section-remote">
        <div className="header">
          <Icon name="streaming" size={36} />
          <div className="content">
            <h2>Active Slide</h2>
            <p className="ingress">
              Choose which slide to show on the big screen.
            </p>
          </div>
        </div>
        <div className="remotes">
          <Button
            onClick={() => setActiveSlideState("image")}
            variant={activeSlide === "image" ? "primary" : "secondary"}
            className="btn-remote"
          >
            <Icon name="image" color="inverse" size={24} />
            Show Image
            {activeSlide === "image" && (
              <Icon
                name="checkmark"
                color="inverse"
                size={20}
                className="icon-checkmark"
              />
            )}
          </Button>
          <Button
            onClick={() => setActiveSlideState("rapidQuestion")}
            variant={activeSlide === "rapidQuestion" ? "primary" : "secondary"}
            className="btn-remote"
          >
            <Icon name="question" color="inverse" size={24} />
            Show Question
            {activeSlide === "rapidQuestion" && (
              <Icon
                name="checkmark"
                color="inverse"
                size={20}
                className="icon-checkmark"
              />
            )}
          </Button>
        </div>
      </div>

      <div className="section-slide-mode">
        <div className="header">
          <Icon name="loop" size={26} />
          <div className="content">
            <h2>Slide Mode</h2>
            <p className="ingress">Choose how the slides should switch.</p>
          </div>
        </div>
        <div className="modes">
          <RadioCard
            name="mode"
            icon="finger"
            iconClassName="icon-finger"
            title="Manual"
            description="Switch slides yourself (remote control or above)."
          />
          <RadioCard
            name="mode"
            icon="play"
            title="Auto Slide"
            description="Automatically switch beetween image and question."
          />
          <RadioCard
            name="mode"
            icon="date"
            title="Schedule"
            description="Set specific times for each slides."
          />
        </div>
      </div>
      <Loading isLoading={isLoading} />
    </div>
  );
}

export default DisplayControl;
