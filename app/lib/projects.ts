export type Project = {
  slug: string;
  name: string;
  description: string;
};

export const projects: Project[] = [
  {
    slug: "portfolio",
    name: "Portfolio Website",
    description: "My personal website built with Next.js.",
  },
  {
    slug: "todo-app",
    name: "Todo App",
    description: "A simple task management application.",
  },
  {
    slug: "weather-app",
    name: "Weather App",
    description: "An application that displays weather information.",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
