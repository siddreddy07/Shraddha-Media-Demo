import { useState, useRef, useMemo } from "react";
import ReactQuill from "react-quill";
import Quill from "quill";
import "react-quill/dist/quill.snow.css";

/* ---------- Custom YouTube Blot ---------- */
const BlockEmbed = Quill.import("blots/block/embed");

class YoutubeBlot extends BlockEmbed {
  static blotName = "youtube";
  static tagName = "div";
  static className = "youtube-embed";

  static create(videoId) {
    const node = super.create();
    node.setAttribute("data-id", videoId);

    const thumbnail = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;

    // Show thumbnail with play button
    node.innerHTML = `
  <div style="position: relative; display: inline-block; cursor: pointer;">
    <img src="${thumbnail}" style="max-width: 100%; border-radius: 8px;" />
    <div style="position: absolute; 
                top: 50%; 
                left: 50%;
                transform: translate(-50%, -50%);
                background: rgba(0,0,0,0.6);
                border-radius: 50%; 
                width: 60px; 
                height: 60px; 
                display: flex; 
                align-items: center; 
                justify-content: center;
                font-size: 28px; 
                color: white;">
      ▶
    </div>
  </div>
`;


    // On click → replace with iframe
    node.addEventListener("click", () => {
      node.innerHTML = `
        <iframe 
          width="560" 
          height="315" 
          src="https://www.youtube.com/embed/${videoId}?autoplay=1"
          frameborder="0" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        ></iframe>
      `;
    });

    return node;
  }

  static value(node) {
    return node.getAttribute("data-id");
  }
}

Quill.register(YoutubeBlot);

/* ---------- Editor Component ---------- */
export default function RichTextEditor({ value, onChange }) {
  const [content, setContent] = useState(value || "");
  const [showImageInput, setShowImageInput] = useState(false);
  const [showYoutubeInput, setShowYoutubeInput] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [youtubeUrl, setYoutubeUrl] = useState("");
  const quillRef = useRef(null);

  /* ---- Regex to extract video ID ---- */
  const extractVideoId = (url) => {
    try {
      const regExp =
        /(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/;
      const match = url.match(regExp);
      return match && match[1] ? match[1] : null;
    } catch {
      return null;
    }
  };

  /* ---- Insert Image ---- */
  const insertImage = () => {
    if (imageUrl) {
      const editor = quillRef.current.getEditor();
      const range = editor.getSelection(true);
      editor.insertEmbed(range.index, "image", imageUrl);
      setImageUrl("");
      setShowImageInput(false);
    }
  };

  /* ---- Insert YouTube ---- */
  const insertYoutube = () => {
    if (youtubeUrl) {
      const videoId = extractVideoId(youtubeUrl);
      if (videoId) {
        const editor = quillRef.current.getEditor();
        const range = editor.getSelection(true);
        editor.insertEmbed(range.index, "youtube", videoId);
      }
      setYoutubeUrl("");
      setShowYoutubeInput(false);
    }
  };

  /* ---- Quill Modules ---- */
  const modules = useMemo(
    () => ({
      toolbar: {
        container: [
          ["bold", "italic", "underline", "strike"],
          [{ list: "ordered" }, { list: "bullet" }],
          ["link"],
          ["image", "video", "clean"],
        ],
        handlers: {
          image: () => setShowImageInput((prev) => !prev),
          video: () => setShowYoutubeInput((prev) => !prev),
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

      {/* Image Input */}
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
            className="px-3 py-1 bg-[#ba7823] text-white rounded hover:bg-[#7a5515]"
          >
            Insert
          </button>
        </div>
      )}

      {/* YouTube Input */}
      {showYoutubeInput && (
        <div className="flex items-center gap-2 p-2 border rounded bg-gray-50">
          <input
            type="text"
            value={youtubeUrl}
            onChange={(e) => setYoutubeUrl(e.target.value)}
            placeholder="Paste YouTube link"
            className="flex-1 p-1 border rounded"
          />
          <button
            onClick={insertYoutube}
            className="px-3 py-1 bg-[#ba7823] text-white rounded cursor-pointer hover:bg-[#7a5515]"
          >
            Insert
          </button>
        </div>
      )}
    </div>
  );
}
