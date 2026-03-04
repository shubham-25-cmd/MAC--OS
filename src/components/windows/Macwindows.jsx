import React from "react";
import { Rnd } from "react-rnd";
import "./window.scss";

const Macwindows = ({
  children,
  title,
  windowName,
  // eslint-disable-next-line no-unused-vars
  windowstate,
  SetWindowstate,
}) => {
  return (
    <Rnd
      default={{
        x: 250,
        y: 120,
        width: 850,
        height: 550,
      }}
      dragHandleClassName="nav"
      minWidth={400}
      minHeight={300}
      bounds="window"
      enableResizing={true}
    >
      <div className="window">
        <div className="nav">
          <div className="dots">
            {/* CLOSE BUTTON */}
            <div
              onClick={() =>
                SetWindowstate((prev) => ({
                  ...prev,
                  [windowName]: false,
                }))
              }
              className="dot red"
            ></div>

            <div className="dot yellow"></div>
            <div className="dot green"></div>
          </div>

          <div className="title">{title}</div>
        </div>

        <div className="main-content">{children}</div>
      </div>
    </Rnd>
  );
};

export default Macwindows;