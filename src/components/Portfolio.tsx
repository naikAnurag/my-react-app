import { useProjects } from "../hooks/useProjects";
import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";

export const PortfolioPage = () => {
  const { projects } = useProjects();
  const context = useContext(ThemeContext);
  return (
    <div
      className={`min-h-screen my-10 ${context?.theme === "dark" ? "bg-slate-900" : "bg-gray-200"} ${context?.theme === "dark" ? "text-white" : "text-black"}`}
    >
      <div
        className={`max-w-4xl mx-auto flex justify-center items-center flex-col py-10 `}
      >
        <h1 className="font-bold p-6 text-4xl ">My Personal Portfolio</h1>
        <p className="font-thin ">
          Hey there! I'm <span>Anurag Anil Naik</span> and I'm a
          <span> Full Stack Developer</span> dedicated to building
          high-performance web applications. Using React, TypeScript, and Vite,
          I craft lightning-fast, type-safe solutions wrapped in sleek Tailwind
          CSS interfaces. My work focuses on bridging the gap between robust
          back-end logic and polished, responsive user experiences.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {projects.map((project) => (
          <div
            key={project.id}
            className={`p-6 ${context?.theme === "dark" ? "bg-slate-800" : "bg-gray-200"} border border-slate-700 rounded-2xl hover:border-emerald-500 transition-all duration-300 group shadow-xl`}
          >
            <h3 className="text-2xl font-bold mb-4 group-hover:text-emerald-400 transition-colors">
              {project.title}
            </h3>
            <div className="flex flex-wrap gap-2 mb-6">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-mono bg-slate-900 px-2 py-1 rounded text-slate-400"
                >
                  {tech}
                </span>
              ))}
            </div>
            <span
              className={`text-sm font-bold ${project.status === "Completed" ? "text-emerald-400" : "text-amber-500"}`}
            >
              {project.status.toUpperCase()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
