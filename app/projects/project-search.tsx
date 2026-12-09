"use client";

import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/lib/projects";

export default function ProjectSearch({ projects }: { projects: Project[] }) {
  const [searchText, setSearchText] = useState("");

  const filteredProjects = projects.filter((project) => {
    const searchValue = searchText.toLowerCase();

    return (
      project.name.toLowerCase().includes(searchValue) ||
      project.description.toLowerCase().includes(searchValue)
    );
  });

  return (
    <div className="mt-6">
      <label htmlFor="project-search" className="block font-medium">
        Search projects
      </label>
      <input
        id="project-search"
        type="search"
        value={searchText}
        onChange={(event) => setSearchText(event.target.value)}
        placeholder="Type a project name or description"
        className="mt-2 w-full rounded border px-3 py-2"
      />

      {filteredProjects.length === 0 ? (
        <p className="mt-4 text-gray-600">No projects found.</p>
      ) : (
        <ul className="mt-4 space-y-4">
          {filteredProjects.map((project) => (
            <li key={project.slug}>
              <Link
                href={`/projects/${project.slug}`}
                className="text-blue-600 underline"
              >
                {project.name}
              </Link>
              <p className="mt-1 text-gray-600">{project.description}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
