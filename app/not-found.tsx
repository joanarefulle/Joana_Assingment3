import Link from "next/link";

export default function NotFound() {
  return (
    <main className="p-8 text-center">
      <h1 className="text-3xl font-bold">
        Project Not Found!
      </h1>

      <p className="mt-4">
        Sorry, the project you are looking for does not exist.
      </p>

      <Link
        href="/"
        className="mt-6 inline-block text-blue-600 underline"
      >
        Back to Home
      </Link>
    </main>
  );
}
