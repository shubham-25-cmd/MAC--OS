import React, { useEffect, useState } from "react";
import Macwindows from "./Macwindows";
import SyntaxHighlighter from "react-syntax-highlighter";
import { atelierDuneDark } from "react-syntax-highlighter/dist/esm/styles/hljs";
import "./note.scss";

const Note = ({ windowName, title, windowstate, SetWindowstate }) => {
  const [markdown, setMarkdown] = useState(null);

  useEffect(() => {
    fetch("/note.txt")
      .then((res) => res.text())
      .then((text) => setMarkdown(text));
  }, []);

  return (
    <Macwindows
      windowName={windowName}
      title={title}
      windowstate={windowstate}
      SetWindowstate={SetWindowstate}
    >
      <div className="note-window">
        {markdown ? (
          <SyntaxHighlighter language="typescript" style={atelierDuneDark}>
            {markdown}
          </SyntaxHighlighter>
        ) : (
          <p>Loading...</p>
        )}
      </div>
    </Macwindows>
  );
};

export default Note;