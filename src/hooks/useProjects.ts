import { useState } from "react";

export interface Project {
  id: number;
  title: string;
  techStack: string[];
  status: "Inprogress" | "Completed";
}

export const useProjects = () => {
  const [projects] = useState<Project[]>([
    {
      id: 1,
      title: "User Profile",
      techStack: ["React", "TypeScript", "Tailwind"],
      status: "Completed",
    },
    {
      id: 2,
      title: "Counter",
      techStack: ["React", "TypeScript", "Tailwind"],
      status: "Completed",
    },
    {
      id: 3,
      title: "Todo List",
      techStack: ["React", "TypeScript", "useReducer"],
      status: "Completed",
    },
    {
      id: 4,
      title: "Personal Portfolio",
      techStack: ["React", "TypeScript", "Vite"],
      status: "Inprogress",
    },
  ]);

  return { projects };
};
