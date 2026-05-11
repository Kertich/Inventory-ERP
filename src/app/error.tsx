"use client";

type ErrorPageProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <main className="p-6">
      <h2 className="text-lg font-semibold">Something went wrong</h2>
      <p className="mt-2 text-sm text-slate-500">{error.message}</p>
      <button className="mt-4 rounded-md bg-slate-900 px-3 py-2 text-white" onClick={reset}>
        Try again
      </button>
    </main>
  );
}
