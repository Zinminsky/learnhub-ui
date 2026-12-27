import { cacheLife } from "next/cache";
import { getCourses } from "@/lib/api";
import { CourseCatalog } from "@/components/course/CourseCatalog";

/**
 * Server Component: loads data on the server, then hands it to the
 * interactive Client Component. `use cache` makes this page part of the
 * static shell (Next.js Cache Components).
 */
export default async function HomePage() {
  "use cache";
  cacheLife("hours");

  const courses = await getCourses();

  return (
    <>
      <div className="mb-10 max-w-2xl">
        <h1 className="mb-3 text-4xl font-bold tracking-tight text-slate-900">
          Learn modern web development
        </h1>
        <p className="text-lg text-slate-600">
          Short, practical courses on HTML, TypeScript, React, accessibility and performance.
        </p>
      </div>
      <CourseCatalog courses={courses} />
    </>
  );
}
