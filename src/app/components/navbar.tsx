"use client";

import HoverGrow from "./hovergrow";
import PageOpacity from "./pageopacity";
import Contact from "./contact";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-3 z-50 w-full overflow-x-clip">
      <div className="relative mx-auto w-full max-w-screen-2xl px-3 md:px-5">
        <div className="ml-auto flex w-fit max-w-full flex-col items-end gap-2 md:ml-0 md:block">
          <PageOpacity>
            <div
              className={`pointer-events-auto flex w-fit max-w-full flex-row items-center gap-1 rounded-full px-1 py-2 text-xs font-medium text-white transition-[background-color,backdrop-filter] duration-300 sm:gap-2 sm:text-sm md:absolute md:left-1/2 md:top-0 md:-translate-x-1/2 md:gap-2 md:px-4 md:text-base lg:text-xl ${
                scrolled ? "bg-slate-950/25 backdrop-blur-md" : "bg-transparent"
              }`}
            >
              <HoverGrow>
                <a
                  href="#tecnologias"
                  className="px-2 py-1 transition-colors duration-200 text-slate-300 hover:text-[#a4e2ff] md:mx-1"
                >
                  technologies
                </a>
              </HoverGrow>

              <HoverGrow>
                <a
                  href="#projetos"
                  className="px-2 py-1 transition-colors duration-200 text-slate-300 hover:text-[#98deff] md:mx-1"
                >
                  projects
                </a>
              </HoverGrow>

            </div>
          </PageOpacity>
          <div className="md:absolute md:right-0 md:top-0">
            <Contact scrolled={scrolled} />
          </div>
        </div>
      </div>
    </div>
  );
}