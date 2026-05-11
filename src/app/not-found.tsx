import Link from "next/link";

export default function NotFound() {
  return (
    <main className="p-6">
      <h1 className="text-xl font-semibold">Page not found</h1>
      <p className="mt-2 text-sm text-slate-500">The page you are looking for does not exist.</p>
      <Link className="mt-4 inline-flex text-sm font-medium text-indigo-600" href="/dashboard">
        Back to dashboard
      </Link>
    </main>
  );
}
