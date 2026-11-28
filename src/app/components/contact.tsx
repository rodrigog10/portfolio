import { FaInstagram, FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import HoverGrow from "./hovergrow";

export default function Contact({ scrolled }: { scrolled: boolean }) {
  return (
    <div
      id="contato"
      className={`pointer-events-auto flex items-center justify-center gap-3 rounded-full px-3 py-2 text-white transition-[background-color,backdrop-filter] duration-300 sm:gap-4 sm:px-4 ${
        scrolled ? "bg-slate-950/25 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <HoverGrow>
        <a
          href="https://github.com/rodrigog10"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="flex items-center text-slate-100 transition-colors hover:text-cyan-200"
        >
          <FaGithub className="text-xl sm:text-[22px]" />
        </a>
      </HoverGrow>

      <HoverGrow>
        <a
          href="https://www.linkedin.com/in/rodrigobisppo/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="flex items-center text-slate-100 transition-colors hover:text-cyan-200"
        >
          <FaLinkedin className="text-xl sm:text-[22px]" />
        </a>
      </HoverGrow>

      <HoverGrow>
        <a
          href="https://www.instagram.com/rodrigobisppo"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="flex items-center text-slate-100 transition-colors hover:text-cyan-200"
        >
          <FaInstagram className="text-xl sm:text-[22px]" />
        </a>
      </HoverGrow>

      <HoverGrow>
        <a
          href="mailto:rodrigobisppo123@gmail.com"
          aria-label="Email"
          className="flex items-center text-slate-100 transition-colors hover:text-cyan-200"
        >
          <MdEmail className="text-xl sm:text-[22px]" />
        </a>
      </HoverGrow>
    </div>
  );
}
