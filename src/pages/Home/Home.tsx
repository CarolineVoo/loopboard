import { useEffect, useState } from "react";
import Icon from "../../components/common/Icon/Icon";
import PageHeader from "../../components/common/PageHeader/PageHeader";
import Slider from "../../components/common/Slider/Slider";
import "./Home.css";
import type { RapidQuestion } from "../../interfaces/rapidQuestion";
import Loading from "../../components/common/Loading/Loading";
import { getContent } from "../../services/contentServices";
import { getRapidQuestion } from "../../services/rapidQuestionService";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  
  const [image, setImage] = useState<string | null>(null);
  const [rapidQuestion, setRapidQuestion] = useState<RapidQuestion | null>(
    null,
  );

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const content = await getContent();

        if (!content) return;

        setImage(content.image ?? null);

        if (content.activeQuestionId) {
          const question = await getRapidQuestion(content.activeQuestionId);
          setRapidQuestion(question);
        }
      } catch (error) {
        console.error("Failed to fetch content:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchContent();
  }, []);

  return (
    <div className="home">
      <PageHeader
        title="Home"
        iconType="home"
        ingress="Preview your content and launch the full screen experience."
        buttonText="Full screen mode"
        buttonIcon="fullMode"
        onClick={() => navigate("/display")}
      />
      {isLoading ? (
        <Loading isLoading={isLoading} />
      ) : (
        <div className="section">
          <div className="header">
            <Icon name="eye" size={36} />
            <div>
              <p className="title">Content Preview</p>
              <p className="ingress">
                See how your content will look on the big screen.
              </p>
            </div>
          </div>
          <div className="content">
            <Slider image={image} rapidQuestion={rapidQuestion} />
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
