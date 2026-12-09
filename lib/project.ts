export type Project = {
  slug: string;
  name: string;
  description: string;
};

export const projects: Project[] = [
  {
    slug: "portfolio",
    name: "Portfolio",
    description: "My personal site built with Next.js.",
  },
  {
    slug: "todo-app",
    name: "Todo App",
    description: "A simple task list for organizing daily activities.",
  },
  {
    slug: "weather-app",
    name: "Weather App",
    description: "An application that displays weather information.",
  },
];
