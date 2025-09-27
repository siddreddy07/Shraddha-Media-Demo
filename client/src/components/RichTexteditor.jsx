import { useState, useRef, useMemo } from "react";
import ReactQuill from "react-quill";
import Quill from "quill";
import "react-quill/dist/quill.snow.css";

/* ---------- Custom YouTube Blot ---------- */
const BlockEmbed = Quill.import("blots/block/embed");

class YoutubeBlot extends BlockEmbed {
  static blotName = "youtube";
  static tagName = "div";
  static className = "youtube-embed-wrapper";

  static create(videoId) {
    const node = super.create();
    node.setAttribute("data-id", videoId);

    const thumbnail = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;

    node.innerHTML = `
      <div class="youtube-thumbnail" data-video="${videoId}">
        <img src="${thumbnail}" alt="YouTube video thumbnail" />
        <div class="youtube-play-button">▶</div>
      </div>
    `;

    // Replace thumbnail with iframe on click
    node.addEventListener("click", () => {
      node.innerHTML = `
        <div class="youtube-iframe-container">
          <iframe 
            src="https://www.youtube.com/embed/${videoId}?autoplay=1"
            title="YouTube video"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>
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
    <div className="w-full relative h-72 space-y-2">
      <ReactQuill
        ref={quillRef}
        theme="snow"
        value={content}
        className="absolute w-full h-full"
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
