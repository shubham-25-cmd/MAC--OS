import React from "react";
import Macwindows from "./Macwindows";
import "./spotify.scss";

const Spotify = ({ windowName, title, windowstate, SetWindowstate }) => {
  return (
    <Macwindows
      windowName={windowName}
      title={title}
      windowstate={windowstate}
      SetWindowstate={SetWindowstate}
    >
      <div className="spotify-window">
        <iframe
          src="https://open.spotify.com/embed/playlist/37i9dQZEVXbMWDif5SCBJq?utm_source=generator&theme=0"
          style={{ borderRadius: "12px" }}
          width="100%"
          height="352"
          frameBorder="0"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          loading="lazy"
        ></iframe>
      </div>
    </Macwindows>
  );
};

export default Spotify;