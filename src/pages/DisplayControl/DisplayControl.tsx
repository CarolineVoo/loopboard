import "./DisplayControl.css";
import PageHeader from "../../components/common/PageHeader/PageHeader";
import Icon from "../../components/common/Icon/Icon";
import Button from "../../components/common/Button/Button";
import RadioCard from "../../components/common/RadioCard/RadioCard";
import { useState } from "react";
import Loading from "../../components/common/Loading/Loading";

function DisplayControl() {
  const [isLoading, setIsLoading] = useState<boolean>(false);

  return (
    <div className="display-control">
      <PageHeader
        title="Display Control"
        iconType="desktop"
        ingress="Controls what's shown on the big screen and manage slide behavior remotely."
      />

      <div className="section-live">
        <div className="live-content active">
          <div className="header">
            <div className="live-tag">LIVE</div>
            <Icon name="image" size={36} />
            <div className="content">
              <h2>Image Slide</h2>
              <p className="ingress">The uploaded image from Settings</p>
            </div>
          </div>
          <div className="illustration">
            <Icon name="imageMountain" size={140} />
          </div>
          <Button variant="secondary" className="btn-preview">
            <Icon name="eye" color="inverse" size={18} />
            Preview
          </Button>
        </div>
        <div className="live-content">
          <div className="header">
            <Icon name="question" size={36} />
            <div className="content">
              <h2>Rapid Question</h2>
              <p className="ingress">The current question from Settings.</p>
            </div>
          </div>
          <div className="illustration">
            <Icon name="question" size={50} className="icon-question" />
            <div className="question-dummy"></div>
            <div className="question-dummy"></div>
          </div>
          <Button variant="secondary" className="btn-preview">
            <Icon name="eye" color="inverse" size={18} />
            Preview
          </Button>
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
          <Button variant="primary" className="btn-remote">
            <Icon name="image" color="inverse" size={24} />
            Show Image
            <Icon
              name="checkmark"
              color="inverse"
              size={20}
              className="icon-checkmark"
            />
          </Button>
          <Button variant="secondary" className="btn-remote">
            <Icon name="question" color="inverse" size={24} />
            Show Question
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
