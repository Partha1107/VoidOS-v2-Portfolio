import { useRef, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import "./Ui/App.css";
import VariableProximity from "./components/VariableProximity/VariableProximity";
import BackgroundPage from "./pages/backgroundpage";
import Dock from "./components/Dock/Dock";
import { assets } from "./assets/assets";
import "./Ui/App.css";

import LoaderPage from "./pages/loader.jsx";
import LoginPage from "./pages/login.jsx";
import Header from "./pages/header";
import Folder from "./pages/folder";
import SettingPage from "./pages/settingpage";

export default function App() {
  const containerRef = useRef(null);
  const navigate = useNavigate();

  // OS State Management
  const [isBooted, setIsBooted] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const dockItems = [
    {
      icon: (
        <img
          src={assets.finder}
          alt="Finder"
          style={{ width: 50, height: 50 }}
        />
      ),
      label: "Finder",
      onClick: () => navigate("/folder"),
    },
    {
      icon: (
        <img
          src={assets.launcher}
          alt="Launcher"
          style={{ width: 50, height: 50 }}
        />
      ),
      label: "Launcher",
      onClick: () => navigate("/Launcher"),
    },
    {
      icon: (
        <img
          src={assets.calender}
          alt="calender"
          style={{ width: 50, height: 50 }}
        />
      ),
      label: "calender",
      onClick: () => navigate("/calender"),
    },
    {
      icon: (
        <img src={assets.mail} alt="Mail" style={{ width: 50, height: 50 }} />
      ),
      label: "Mail",
      onClick: () => navigate("/Mail"),
    },
    {
      icon: (
        <img
          src={assets.settings}
          alt="settings"
          style={{ width: 50, height: 50 }}
        />
      ),
      label: "settings",
      onClick: () => navigate("/settings"),
    },
    {
      icon: (
        <img
          src={assets.appleTV}
          alt="AppleTV"
          style={{ width: 50, height: 50 }}
        />
      ),
      label: "AppleTV",
      onClick: () => navigate("/appleTV"),
    },
    { type: "divider" },
    {
      icon: (
        <img
          src={assets.folder}
          alt="Folder"
          style={{ width: 50, height: 50 }}
        />
      ),
      label: "Folder",
      onClick: () => navigate("/folder"),
    },
    {
      icon: (
        <img src={assets.trash} alt="Trash" style={{ width: 50, height: 50 }} />
      ),
      label: "Trash",
      onClick: () => navigate("/Trash"),
    },
  ];

  return (
    <div>
      {/* 1. Loader Screen */}
      {!isBooted && <LoaderPage onComplete={() => setIsBooted(true)} />}

      {/* 2. Login Screen */}
      {isBooted && !isLoggedIn && (
        <LoginPage onLogin={() => setIsLoggedIn(true)} />
      )}

      {/* 3. Desktop Environment (always mounts, but only interactable/visible after login if we wanted to. We just let the overlays cover it.) */}
      <Header />
      <BackgroundPage />

      {/* Center Title */}
      <div
        ref={containerRef}
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          color: "white",
          cursor: "default",
          zIndex: 1000,
          pointerEvents: "none",
          textAlign: "center",
        }}
      >
        <p className="glass-text">Hi I am Ashwin,</p>
        <VariableProximity
          label={"portfolio"}
          className={"italic font-black"}
          fromFontVariationSettings="'wght' 500"
          toFontVariationSettings="'wght' 1000"
          containerRef={containerRef}
          radius={100}
          falloff="linear"
          style={{
            zIndex: 2,
            fontSize: "140px",
            fontWeight: 900,
            fontStyle: "italic",
          }}
        />
      </div>

      {/* Routes */}
      <Routes>
        <Route path="/folder" element={<Folder />} />

        <Route path="/settings" element={<SettingPage />} />

        <Route
          path="/archive"
          element={<h1 className="page">Archive Page</h1>}
        />

        <Route
          path="/profile"
          element={<h1 className="page">Profile Page</h1>}
        />
      </Routes>

      {/* Dock */}
      <div
        style={{
          padding: 0,
          position: "fixed",
          top: "0",
          bottom: "0",
          right: "10px",
          display: "flex",
          alignItems: "center",
          zIndex: 2000,
        }}
      >
        <Dock
          items={dockItems}
          panelHeight={60}
          baseItemSize={50}
          magnification={65}
          direction="vertical"
        />
      </div>
    </div>
  );
}
