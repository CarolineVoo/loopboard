import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import './assets/styles/variables.css';
import Overview from "./pages/Overview/Overview";
import Settings from "./pages/Settings/Settings";
import Stats from "./pages/Stats/Stats";
import Sidebar from "./components/layout/Sidebar/Sidebar";
import { useEffect } from "react";

function App() {

  useEffect(() => {
    const interval = setInterval(() => {
      window.location.reload();
    }, 60 * 60 * 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <HashRouter>
      <div className="loopboard">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/overview" />} />

            <Route path="/overview" element={<Overview />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/stats" element={<Stats />} />
          </Routes>
        </main>
      
        <div className="image">
          <img src="src/assets/images/meny.jpg" />
        </div>
      </div>
    </HashRouter>
  );
}

export default App;
