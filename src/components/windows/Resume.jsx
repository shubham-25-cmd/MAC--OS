import React from "react";
import Macwindows from "./Macwindows";
import "./resume.scss";

const Resume = ({ windowName, title, windowstate, SetWindowstate }) => {
  return (
    <Macwindows
      windowName={windowName}
      title={title}
      windowstate={windowstate}
      SetWindowstate={SetWindowstate}
    >
      <div className="resume-window">
        <iframe
          src="/resume.pdf"
          frameBorder="0"
          allowFullScreen
          width="100%"
          height="100%"
        ></iframe>
      </div>
    </Macwindows>
  );
};

export default Resume;