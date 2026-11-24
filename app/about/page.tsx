import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1>Hello, my name is Your Name</h1>
      <p>Two or three sentences about you.</p>
      <Link href="/projects">See my projects</Link>
    </main>
  );
}