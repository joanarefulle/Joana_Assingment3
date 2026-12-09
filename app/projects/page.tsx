import Link from "next/link";
import { projects } from "@/lib/projects";
import ProjectSearch from "./project-search";

export const metadata = {
  title: "Projects | Joana",
};

export default function ProjectsPage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">My Projects</h1>
      <ProjectSearch projects={projects} />
    </main>
  );
}

