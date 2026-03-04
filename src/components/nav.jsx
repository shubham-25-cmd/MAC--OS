import React from "react";
import "./nav.scss";
import apple from "../assets/apple.svg";
import wifi from "../assets/wifi.svg";
import Datetime from "./Datetime";

const Nav = ({ windowstate, SetWindowstate }) => {
  const openWindow = (name) => {
    SetWindowstate((prev) => ({
      ...prev,
      [name]: true,
    }));
  };

  return (
    <nav className="nav">
      <div className="left">
        <div className="nav-icon">
          <img src={apple} alt="Apple" />
        </div>

        <div
          className={`nav-item ${windowstate?.chrome ? "active" : ""}`}
          onClick={() => openWindow("chrome")}
        >
          <p>Chrome</p>
        </div>

        <div className="nav-item">
          <p>File</p>
        </div>

        <div
          className={`nav-item ${windowstate?.camera ? "active" : ""}`}
          onClick={() => openWindow("camera")}
        >
          <p>Camera</p>
        </div>

        {/* Terminal Click */}
        <div
          className={`nav-item ${windowstate?.cli ? "active" : ""}`}
          onClick={() => openWindow("cli")}
        >
          <p>Terminal</p>
        </div>
      </div>

      <div className="right">
        <div className="nav-icon">
          <img src={wifi} alt="wifi" />
        </div>
        <Datetime />
      </div>
    </nav>
  );
};

export default Nav;
