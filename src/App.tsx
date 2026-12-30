import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import "./assets/styles/variables.css";
import DisplayControl from "./pages/DisplayControl/DisplayControl";
import Content from "./pages/Content/Content";
import Stats from "./pages/Stats/Stats";
import Sidebar from "./components/layout/Sidebar/Sidebar";
import { useEffect, useState } from "react";
// import image from "./assets/images/meny.jpg";
import MobileNavigation from "./components/layout/MobileNavigation/MobileNavigation";
import Home from "./pages/Home/Home";
import DisplayMode from "./pages/DisplayMode/DisplayMode";

function App() {
  const [isSideBarOpen, setIsSideBarOpen] = useState(false);

  useEffect(() => {
    const interval = setInterval(
      () => {
        window.location.reload();
      },
      60 * 60 * 1000,
    );
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <HashRouter>
        <div className="loopboard">
          <MobileNavigation
            onMenuClick={() => setIsSideBarOpen(!isSideBarOpen)}
          />
          <div className="wrapper">
            {isSideBarOpen && (
              <div
                className="side-bar-overlay"
                onClick={() => setIsSideBarOpen(false)}
              ></div>
            )}
            <Sidebar
              isOpen={isSideBarOpen}
              onClose={() => setIsSideBarOpen(false)}
            />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<Navigate to="/home" />} />

                <Route path="/home" element={<Home />} />
                <Route path="/display-control" element={<DisplayControl />} />
                <Route path="/content" element={<Content />} />
                <Route path="/stats" element={<Stats />} />
                <Route path="/display" element={<DisplayMode />} />
              </Routes>
            </main>
          </div>

          {/* <div className="image">
            <img src={image} alt="Meny" />
          </div> */}
        </div>
      </HashRouter>
    </>
  );
}

export default App;
