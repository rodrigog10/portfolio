"use client";

import { useState } from "react";

import PageOpacity from "./pageopacity";
import TecnologiaCard from "./tecnologiecard";
import HoverGrow from "./hovergrow";
import { DiJava } from "react-icons/di";
import {
  SiApachemaven,
  SiDocker,
  SiFlyway,
  SiGit,
  SiGithub,
  SiJavascript,
  SiJunit5,
  SiMysql,
  SiNextdotjs,
  SiOpenapiinitiative,
  SiScalar,
  SiPostman,
  SiPostgresql,
  SiReact,
  SiSpring,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

const categories = {
  "back-end": [
    { nome: "Java", Icon: DiJava, color: "#f89820" },
    { nome: "Spring Boot", Icon: SiSpring, color: "#6db33f" },
    { nome: "PostgreSQL", Icon: SiPostgresql, color: "#4169e1" },
    { nome: "MySQL", Icon: SiMysql, color: "#4479a1" },
    { nome: "OpenAPI", Icon: SiOpenapiinitiative, color: "#6ba539" },
    { nome: "Scalar", Icon: SiScalar, color: "#8b5cf6" },
    { nome: "JUnit 5", Icon: SiJunit5, color: "#25a162" },
    { nome: "Flyway", Icon: SiFlyway, color: "#cc0200" },
    { nome: "Maven", Icon: SiApachemaven, color: "#c71a36" },
  ],
  "front-end": [
    { nome: "JavaScript", Icon: SiJavascript, color: "#f7df1e" },
    { nome: "TypeScript", Icon: SiTypescript, color: "#3178c6" },
    { nome: "React", Icon: SiReact, color: "#61dafb" },
    { nome: "Next.js", Icon: SiNextdotjs, color: "#ffffff" },
    { nome: "Tailwind CSS", Icon: SiTailwindcss, color: "#06b6d4" },
  ],
  tools: [
    { nome: "Docker", Icon: SiDocker, color: "#2496ed" },
    { nome: "Git", Icon: SiGit, color: "#f05032" },
    { nome: "GitHub", Icon: SiGithub, color: "#ffffff" },
    { nome: "Postman", Icon: SiPostman, color: "#ff6c37" },
  ],
};

type Category = "all" | keyof typeof categories;
const allTechnologies = Object.values(categories).flat();


export default function Tecnologies() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("all");
  const isAllSelected = selectedCategory === "all";
  const technologies = isAllSelected
    ? allTechnologies
    : categories[selectedCategory];

  return (
    <section className="flex flex-col px-6 md:px-10">
      <PageOpacity>
        <h1
          id="tecnologias"
          className="project-h1 mb-10 text-left text-4xl text-slate-300  sm:text-[3.5rem]"
        >
          technologies
        </h1>
      </PageOpacity>
      <div
        className="mb-6 flex flex-wrap gap-4"
        role="tablist"
        aria-label="Technology categories"
      >
        {(["all", ...Object.keys(categories)] as Category[]).map((category) => {
          const isSelected = selectedCategory === category;

          return (
            <HoverGrow key={category} className="inline-flex">
            <button
              id={`technology-tab-${category}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls="technology-list"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                isSelected
                  ? "bg-cyan-300 text-slate-950"
                  : "bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              {category}
            </button>
            </HoverGrow>
          );
        })}
      </div>
      <PageOpacity>
        {isAllSelected ? (
          <div
            id="technology-list"
            role="tabpanel"
            aria-roledescription="carousel"
            aria-labelledby={`technology-tab-${selectedCategory}`}
            className="technology-marquee-viewport relative left-1/2 w-screen -translate-x-1/2 overflow-hidden"
          >
            <div className="technology-marquee-track flex w-max">
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  aria-hidden={copy === 1}
                  className="technology-marquee-group flex shrink-0 items-center gap-4 py-4 pr-4 sm:gap-8 sm:py-6 sm:pr-8"
                >
                  {technologies.map((tec) => (
                    <div key={`${copy}-${tec.nome}`} className="w-32 sm:w-40 md:w-44">
                      <TecnologiaCard
                        nome={tec.nome}
                        Icon={tec.Icon}
                        iconColor={tec.color}
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div
            id="technology-list"
            role="tabpanel"
            aria-labelledby={`technology-tab-${selectedCategory}`}
            className="grid w-full grid-cols-2 items-start gap-x-3 gap-y-5 sm:grid-cols-3 sm:gap-x-8 sm:gap-y-7 lg:grid-cols-4"
          >
            {technologies.map((tec) => (
                <TecnologiaCard
                  key={tec.nome}
                  nome={tec.nome}
                  Icon={tec.Icon}
                  iconColor={tec.color}
                />
            ))}
          </div>
        )}
      </PageOpacity>
    </section>
  );
}
