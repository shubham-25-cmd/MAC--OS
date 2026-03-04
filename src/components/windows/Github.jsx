import React from "react";
import githubData from "../../assets/github.json";
import Macwindows from "./Macwindows";
import "./github.scss";

const Gitcard = ({ data }) => {
  return (
    <div className="card">
      <img
        src={data.image}
        alt={data.title}
      />

      <h2>{data.title}</h2>

      <p>{data.description}</p>

      <div className="tags">
        {data.tags.map((tag, index) => (
          <span key={index} className="tag">
            {tag}
          </span>
        ))}
      </div>

      <div className="urls">
        <a href={data.repoLink} target="_blank" rel="noopener noreferrer">
          Repository
        </a>
        <a href={data.demoLink} target="_blank" rel="noopener noreferrer">
          Demo
        </a>
      </div>
    </div>
  );
};

const Github = ({ windowName, windowstate, SetWindowstate }) => {
  return (
    <Macwindows
      title="GitHub"
      windowName={windowName}   // ✅ THIS WAS MISSING
      windowstate={windowstate}
      SetWindowstate={SetWindowstate}
    >
      <div className="cards">
        {githubData.map((project) => (
          <Gitcard
            key={project.id}
            data={project}
          />
        ))}
      </div>
    </Macwindows>
  );
};

export default Github;