import "./Settings.css";
import { useState } from "react";
import ImageUpload from "../../components/common/ImageUpload/ImageUpload";
import PageHeader from "../../components/common/PageHeader/PageHeader";
import Icon from "../../components/common/Icon/Icon";
import Button from "../../components/common/Button/Button";
import Input from "../../components/common/Input/Input";
import Loading from "../../components/common/Loading/Loading";

function Settings() {
  const [image, setImage] = useState<File | null>();
  const [question, setQuestion] = useState<string>("");
  const [answerA, setAnswerA] = useState<string>("");
  const [answerB, setAnswerB] = useState<string>("");

  const saveSettings = () => {
    console.log(image);
    console.log(question);
    console.log(answerA);
    console.log(answerB);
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
          <div className="header">
            <Icon name="image" size={36} />
            <div>
              <p className="title">Upload image</p>
              <p className="ingress">
                Choose an image to use for the loop board.
              </p>
            </div>
          </div>
          <ImageUpload onImageChange={setImage}></ImageUpload>
        </div>
        <div className="section">
          <div className="header">
            <Icon name="question" size={36} />
            <div>
              <p className="title">Rapid Question</p>
              <p className="ingress">
                Set up the question and the two answers.
              </p>
            </div>
          </div>
          <div className="content-question">
            <Input
              label="Question"
              name="question"
              placeholder="e.g Will you rather?"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
            />
            <div className="content-answers">
              <Input
                label="Answer A"
                name="answerA"
                placeholder="e.g Be superman"
                value={answerA}
                onChange={(e) => setAnswerA(e.target.value)}
              />

              <Input
                label="Answer B"
                name="answerB"
                placeholder="e.g Be batman"
                value={answerB}
                onChange={(e) => setAnswerB(e.target.value)}
              />
            </div>
          </div>
        </div>

        <Button onClick={saveSettings} icon="save">
          Save
        </Button>
      </div>
      <Loading isLoading={false}/>
    </>
  );
}

export default Settings;
