import { Suspense } from "react";
import FavoriteButton from "./favorite-button";

const projects = {
  portfolio: {
    name: "Portfolio",
    description: "A personal website that showcases my skills, background, and completed projects.",
  },
  "todo-app": {
    name: "Todo app",
    description: "A task management application for creating, completing, and organizing daily activities.",
  },
  "weather-app": {
    name: "Weather app",
    description: "An application that displays current weather information for a selected location.",
  },
};

async function ProjectContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects[slug as keyof typeof projects];

  if (!project) {
    return (
      <main className="p-8">
        <h1 className="text-2xl font-bold">Project not found</h1>
      </main>
    );
  }

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">{project.name}</h1>
      <p className="mt-4">{project.description}</p>
      <FavoriteButton />
    </main>
  );
}

export default function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<main className="p-8">Loading project...</main>}>
      <ProjectContent params={params} />
    </Suspense>
  );
}
