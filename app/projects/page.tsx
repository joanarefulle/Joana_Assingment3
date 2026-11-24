export const metadata = { title: "Projects | Your Name" };

const projects = [
    { id: 1, name: "Project one", description: "One sentence about it." },
    { id: 2, name: "Project two", description: "One sentence about it." },
    { id: 3, name: "Project three", description: "One sentence about it." 
];

export default function ProjectsPage() {
    return (
        <main className="p-8">
            <h1 className="text-2xl font-bold">Projects</h1>
            <ul>
                {projects.map((p) => (
                    <li key={p.id}>{p.name}</li>
                ))}
            </ul>
        </main>
    );
}
