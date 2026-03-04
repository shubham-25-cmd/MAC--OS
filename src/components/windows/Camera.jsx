import React, { useRef } from "react";
import Macwindows from "./Macwindows";
import Webcam from "react-webcam";
import "./camera.scss";

const Camera = ({ windowName, title, windowstate, SetWindowstate }) => {
  const webcamRef = useRef(null);

  const capture = () => {
    const imageSrc = webcamRef.current.getScreenshot();
    console.log("Snapshot captured:", imageSrc);
    alert("Snapshot taken! Check console.");
  };

  return (
    <Macwindows
      windowName={windowName}
      title={title}
      windowstate={windowstate}
      SetWindowstate={SetWindowstate}
    >
      <div className="camera-window">
        <Webcam
          audio={true}
          ref={webcamRef}
          screenshotFormat="image/png"
          width="100%"
          height="100%"
        />
        <button onClick={capture}>Take Snapshot</button>
      </div>
    </Macwindows>
  );
};

export default Camera;