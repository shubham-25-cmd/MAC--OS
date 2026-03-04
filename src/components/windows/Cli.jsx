import React from "react";
import Macwindows from "./Macwindows";
import Terminal from "react-console-emulator";
import "./Cli.scss";

const Cli = ({ windowstate, SetWindowstate }) => {
  const commands = {
    help: {
      description: "List all commands",
      fn: () => `
Available commands:
help, ls, pwd, whoami, date, clear,
echo, cd, cat, projects, skills, contact, camera
`,
    },
    whoami: { description: "Display current user", fn: () => "shubhamkumar" },
    pwd: { description: "Print working directory", fn: () => "/home/shubhamkumar" },
    date: { description: "Show current date", fn: () => new Date().toString() },
    ls: {
      description: "List directory contents",
      fn: () => `
projects.txt
skills.txt
contact.txt
`,
    },
    echo: { description: "Print text", usage: "echo <text>", fn: (...args) => args.join(" ") },
    cd: { description: "Change directory", fn: () => "Directory changing not implemented" },
    cat: {
      description: "Read file content",
      fn: (file) => {
        if (!file) return "Usage: cat <filename>";
        if (file === "projects.txt") return "Portfolio Website\nReact Dashboard\nCLI Portfolio";
        if (file === "skills.txt") return "React\nJavaScript\nSCSS\nNode.js";
        if (file === "contact.txt")
          return "Email: shubham@email.com\nGitHub: github.com/shubham";
        return `cat: ${file}: No such file`;
      },
    },
    camera: {
      description: "Open camera window",
      fn: () => {
        SetWindowstate((prev) => ({ ...prev, camera: true }));
        return "Camera opened!";
      },
    },
  };

  return (
    <Macwindows
      windowName="cli"
      title="CLI"
      windowstate={windowstate}
      SetWindowstate={SetWindowstate}
    >
      <div className="cli-window">
        <Terminal
          commands={commands}
          noDefaults={true}
          welcomeMessage="Welcome to the React Terminal"
          promptLabel="shubhamkumar@portfolio:~$"
        />
      </div>
    </Macwindows>
  );
};

export default Cli;