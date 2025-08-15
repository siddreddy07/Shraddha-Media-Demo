import { useEffect } from "react";
import { useRef } from "react";
import { useState } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

export default function RichTextEditor({ value, onChange }) {
  const [content, setContent] = useState(value || "");
    const quillRef = useRef(null);

  const modules = {
    toolbar: [
      ["bold", "italic", "underline", "strike"],
      [{ list: "ordered" }, { list: "bullet" }],
      ["link"],
      ["clean"],
    ],
  };

   useEffect(() => {
    setContent(value || "");
  }, [value]);

  
  useEffect(() => {
    const editor = quillRef.current?.getEditor();
    if (!editor) return;

    editor.root.addEventListener("paste", (e) => {
      e.preventDefault();
      const text = e.clipboardData.getData("text/plain");
      const range = editor.getSelection();
      editor.insertText(range.index, text);
    });
  }, []);

  return (
    <ReactQuill
      theme="snow"
      value={content}
      onChange={(html) => {
        setContent(html);
        onChange(html);
      }}
      modules={modules}
       placeholder="Write your news content here..."
    />
  );
}
