import { useState, useRef, useMemo } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

export default function RichTextEditor({ value, onChange }) {
  const [content, setContent] = useState(value || "");
  const [showImageInput, setShowImageInput] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const quillRef = useRef(null);

  const insertImage = () => {
    if (imageUrl) {
      const editor = quillRef.current.getEditor();
      const range = editor.getSelection(true);
      editor.insertEmbed(range.index, "image", imageUrl);
      setImageUrl("");
      setShowImageInput(false);
    }
  };

  const modules = useMemo(
    () => ({
      toolbar: {
        container: [
          ["bold", "italic", "underline", "strike"],
          [{ list: "ordered" }, { list: "bullet" }],
          ["link"],
          ["image", "clean"],
        ],
        handlers: {
          image: () => setShowImageInput((prev) => !prev), // toggle input instead of alert/prompt
        },
      },
    }),
    []
  );

  return (
    <div className="w-full space-y-2">
      <ReactQuill
        ref={quillRef}
        theme="snow"
        value={content}
        onChange={(html) => {
          setContent(html);
          onChange(html);
        }}
        modules={modules}
        placeholder="Write your content here..."
      />

      {showImageInput && (
        <div className="flex items-center gap-2 p-2 border rounded bg-gray-50">
          <input
            type="text"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="Paste image URL"
            className="flex-1 p-1 border rounded"
          />
          <button
            onClick={insertImage}
            className="px-3 py-1 bg-rose-500 text-white rounded hover:bg-rose-600"
          >
            Insert
          </button>
        </div>
      )}
    </div>
  );
}
