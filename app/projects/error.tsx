"use client";

export default function Error({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold text-red-600">
        Something went wrong in projects
      </h1>

      <p className="mt-4">{error.message}</p>

      <button
        type="button"
        onClick={() => retry()}
        className="mt-4 rounded bg-blue-600 px-4 py-2 text-white"
      >
        Try again
      </button>
    </main>
  );
}
