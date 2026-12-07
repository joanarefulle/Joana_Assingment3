import Link from "next/link";

export const metadata = {
    title: "Projects | My Site",
};

const projects = [
    { slug: "portfolio", name: "Portfolio" },
    { slug: "todo-app", name: "Todo app" },
    { slug: "weather-app", name: "Weather app" },
];

export default function ProjectsPage() {
    return (
        <main className="p-8">
            <h1 className="text-2xl font-bold">Projects</h1>
            <ul className="mt-4 space-y-2">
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
