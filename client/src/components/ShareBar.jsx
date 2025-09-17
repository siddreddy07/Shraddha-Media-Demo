import {
  FacebookShareButton,
  TwitterShareButton,
  WhatsappShareButton,
  LinkedinShareButton
} from "react-share";

import { FaXTwitter, FaLinkedinIn } from "react-icons/fa6";
import { MdOutlineFacebook } from "react-icons/md";
import { RiWhatsappFill } from "react-icons/ri";
import { AiTwotoneLike } from "react-icons/ai";
import { PiShareFat } from "react-icons/pi";

function ShareBar({ url, title }) {
  return (
    <span className="flex items-center gap-2 w-full">
      {/* Twitter/X */}
      <TwitterShareButton url={url} title={title}>
        <FaXTwitter className="rounded-full" size={20} />
      </TwitterShareButton>

      {/* Facebook */}
      <FacebookShareButton url={url} quote={title}>
        <MdOutlineFacebook
          className="rounded-full bg-blue-600 text-white"
          size={24}
        />
      </FacebookShareButton>

      {/* WhatsApp */}
      <WhatsappShareButton url={url} title={title}>
        <RiWhatsappFill className="text-green-500 rounded-full" size={28} />
      </WhatsappShareButton>

      {/* LinkedIn */}
      <LinkedinShareButton url={url}>
        <FaLinkedinIn className="text-blue-800" size={24} />
      </LinkedinShareButton>

      {/* Likes (static for now) */}
      {/* <span className="flex items-center gap-2 rounded-md bg-[#7a5515] px-2 py-1.5 text-white cursor-pointer">
        <AiTwotoneLike /> <p>Likes</p><p>+15</p>
      </span> */}

      {/* Native share (mobile/web API) */}
      <span
        className="flex items-center gap-2 rounded-md px-2 py-1.5 cursor-pointer"
        onClick={() => {
          if (navigator.share) {
            navigator.share({
              title,
              url
            });
          } else {
            alert("Sharing not supported on this browser.");
          }
        }}
      >
        <PiShareFat /> <p>Share</p>
      </span>
    </span>
  );
}

export default ShareBar;
