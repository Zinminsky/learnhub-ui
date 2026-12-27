import Link from "next/link";

export default function NotFound() {
  return (
    <section className="max-w-xl">
      <h1 className="mb-3 text-3xl font-bold">Page not found</h1>
      <p className="mb-6 text-slate-600">We couldn&apos;t find that course or page.</p>
      <Link href="/" className="text-teal-800 hover:underline">
        Back to all courses
      </Link>
    </section>
  );
}
