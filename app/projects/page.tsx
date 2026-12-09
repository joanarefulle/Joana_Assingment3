import Link from "next/link";
import { projects } from "@/lib/projects";

export const metadata = {
  title: "Projects | Joana",
};

export default function ProjectsPage() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">My Projects</h1>

      <ul className="mt-6 space-y-4">
        {projects.map((project) => (
          <li key={project.slug}>
            <Link
              href={`/projects/${project.slug}`}
              className="text-blue-600 underline"
            >
              {project.name}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}

