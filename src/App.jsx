import React, { useState } from "react";
import "./App.scss";
import Datetime from "./components/Datetime";
import Dock from "./components/Dock";
import Nav from "./components/nav";
import Cli from "./components/windows/Cli";
import Github from "./components/windows/Github";
import Note from "./components/windows/Note";
import Resume from "./components/windows/Resume";
import Spotify from "./components/windows/Spotify";
import Camera from "./components/windows/Camera";
import VoiceControl from "./components/windows/Voicecontrol";
import Chrome from "./components/windows/Chrome";

function App() {
  const [windowState, setWindowState] = useState({
    github: false,
    note: false,
    resume: false,
    spotify: false,
    cli: false,
    camera: false,
    chrome: false, // Chrome window
  });

  return (
    <main className="main">
      <Nav
        windowstate={windowState}
        SetWindowstate={setWindowState}
      />

      <Dock
        windowstate={windowState}
        SetWindowstate={setWindowState}
      />

      <VoiceControl SetWindowstate={setWindowState} />

      {windowState.github && (
        <Github
          windowName="github"
          title="GitHub"
          windowstate={windowState}
          SetWindowstate={setWindowState}
        />
      )}

      {windowState.note && (
        <Note
          windowName="note"
          title="Notes"
          windowstate={windowState}
          SetWindowstate={setWindowState}
        />
      )}

      {windowState.resume && (
        <Resume
          windowName="resume"
          title="Resume"
          windowstate={windowState}
          SetWindowstate={setWindowState}
        />
      )}

      {windowState.spotify && (
        <Spotify
          windowName="spotify"
          title="Spotify"
          windowstate={windowState}
          SetWindowstate={setWindowState}
        />
      )}

      {windowState.cli && (
        <Cli
          windowName="cli"
          title="CLI"
          windowstate={windowState}
          SetWindowstate={setWindowState}
        />
      )}

      {windowState.camera && (
        <Camera
          windowName="camera"
          title="Camera"
          windowstate={windowState}
          SetWindowstate={setWindowState}
        />
      )}

      {/* 🔥 THIS WAS MISSING */}
      {windowState.chrome && (
        <Chrome
          windowName="chrome"
          title="Chrome"
          windowstate={windowState}
          SetWindowstate={setWindowState}
        />
      )}
    </main>
  );
}

export default App;