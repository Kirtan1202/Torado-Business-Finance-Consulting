import React, { useEffect, useRef } from "react";

const tools = [
  { label: "B", command: "bold" },
  { label: "I", command: "italic" },
  { label: "UL", command: "insertUnorderedList" },
  { label: "OL", command: "insertOrderedList" },
];

const RichTextEditor = ({ value, onChange }) => {
  const editorRef = useRef(null);

  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== value) {
      editorRef.current.innerHTML = value || "";
    }
  }, [value]);

  const runCommand = (command) => {
    document.execCommand(command, false);
    onChange(editorRef.current?.innerHTML || "");
  };

  return (
    <div className="rich-editor">
      <div className="rich-editor-toolbar">
        {tools.map((tool) => (
          <button
            type="button"
            key={tool.command}
            className="toolbar-btn"
            onClick={() => runCommand(tool.command)}
          >
            {tool.label}
          </button>
        ))}
      </div>
      <div
        ref={editorRef}
        className="rich-editor-surface"
        contentEditable
        suppressContentEditableWarning
        onInput={(event) => onChange(event.currentTarget.innerHTML)}
      />
    </div>
  );
};

export default RichTextEditor;
