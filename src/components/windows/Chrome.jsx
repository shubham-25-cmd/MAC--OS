import React from "react";
import Macwindows from "./Macwindows";
import "./chrome.scss";

const Chrome = ({ windowName, title, windowstate, SetWindowstate }) => {
  return (
    <Macwindows
      windowName={windowName}
      title={title}
      windowstate={windowstate}
      SetWindowstate={SetWindowstate}
    >
      <div className="chrome-window">
        <iframe
         src="https://wikipedia.org/"
          width="100%"
          height="100%"
          frameborder="0"
          allowFullScreen
        ></iframe>
      </div>
    </Macwindows>
  );
};

export default Chrome;