export type Project = {
  slug: string;
  name: string;
  description: string;
};

export const projects: Project[] = [
  {
    slug: "portfolio-website",
    name: "Portfolio Website",
    description: "A personal Next.js website that showcases my skills, projects, and interests.",
  },
  {
    slug: "task-tracker",
    name: "Task Tracker",
    description: "A productivity app for adding tasks, setting priorities, and tracking daily progress.",
  },
  {
    slug: "weather-dashboard",
    name: "Weather Dashboard",
    description: "A responsive dashboard for viewing current weather details in a clear layout.",
  },
];
