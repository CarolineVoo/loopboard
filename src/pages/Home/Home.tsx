import PageHeader from "../../components/common/PageHeader/PageHeader";
import "./Home.css";

function Home() {
  return (
    <>
      <PageHeader
        title="Home"
        iconType="home"
        ingress="Preview your content and launch the full screen experience."
        buttonText="Full screen mode"
        buttonIcon="fullMode"
      />
    </>
  );
}

export default Home;
