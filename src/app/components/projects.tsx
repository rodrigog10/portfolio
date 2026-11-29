
import PageOpacity from "./pageopacity";

const projects = [
  {
    name: "academy management API",
    description:
      "a RESTful API for managing an academy, built with layered architecture and a focus on maintainability and code quality.",
    highlights: [
      "automated tests with JUnit 5 and Mockito",
      "PostgreSQL migrations with Flyway",
      "Docker, MapStruct and interactive OpenAPI documentation",
    ],
    technologies: [
      "Java 17",
      "OOP",
      "Spring Boot",
      "Spring Data JPA",
      "PostgreSQL",
      "JUnit 5",
        "Mockito",
        "Flyway",
        "Scalar",
        "MapStruct",
      "Docker",
    ],
    repository: "https://github.com/rodrigog10/gestao-academia",
  },
  {
    name: "banking system",
    description:
      "a Java banking application connected to PostgreSQL, organized with MVC, DAO and a service layer for business rules.",
    highlights: [
      "transfers, withdrawals, deposits and account management",
      "business-rule validation and JDBC persistence",
      "Result Pattern, OOP and Clean Code",
    ],
    technologies: ["Java", "OOP", "JDBC", "PostgreSQL", "MVC", "DAO"],
    repository: "https://github.com/rodrigog10/sistema-bancario",
  },
];

export default function Projects() {
  return (
    <section className="relative mt-20 flex flex-col px-6 pb-16 md:px-10">
      <PageOpacity>
        <h2 id="projetos" className="project-h1 mb-10 text-left text-4xl text-slate-100 sm:text-[3.5rem]">
          projects
        </h2>
      </PageOpacity>

      <div className="grid w-full max-w-6xl gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <PageOpacity key={project.name}>
            <article className="transform-gpu flex h-full flex-col rounded-3xl bg-slate-950/45 p-6 shadow-[0_10px_40px_rgba(0,0,0,0.18)] backdrop-blur-md transition-colors sm:p-8">
              <h3 className="text-2xl font-semibold text-slate-50 sm:text-3xl">
                {project.name}
              </h3>
              <p className="mt-3 leading-relaxed text-slate-300">
                {project.description}
              </p>
              <ul className="mt-5 space-y-2 text-sm leading-relaxed text-slate-300">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-2">
                    <span className="text-cyan-300" aria-hidden="true">›</span>
                    {highlight}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-cyan-100"
                  >
                    {technology}
                  </span>
                ))}
              </div>
              <a
                href={project.repository}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 w-fit rounded-full border border-cyan-200/30 px-5 py-2 text-sm font-medium text-cyan-100 transition hover:border-cyan-100 hover:bg-cyan-100/10"
              >
                view repository on GitHub
              </a>
            </article>
          </PageOpacity>
        ))}
      </div>
    </section>
  );
}