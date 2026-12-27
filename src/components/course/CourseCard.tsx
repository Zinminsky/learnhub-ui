import Link from "next/link";
import type { Course } from "@/lib/schemas";
import { totalDuration } from "@/lib/api";
import { LevelBadge } from "@/components/ui/Badge";

/**
 * Lesson 4: `Pick` keeps the card's props minimal — it only needs
 * these fields, which makes it easier to reuse and to test.
 */
type CourseCardProps = {
  course: Pick<Course, "slug" | "title" | "summary" | "level" | "topic" | "lessons">;
};

export function CourseCard({ course }: CourseCardProps) {
  const minutes = totalDuration(course);

  return (
    <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="mb-3 flex items-center gap-2">
        <LevelBadge level={course.level} />
        <span className="text-xs text-slate-500">{course.topic}</span>
      </div>
      <h3 className="mb-2 text-lg font-semibold text-slate-900">
        <Link
          href={`/courses/${course.slug}`}
          className="rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          {course.title}
        </Link>
      </h3>
      <p className="mb-4 flex-1 text-sm text-slate-600">{course.summary}</p>
      <p className="text-xs text-slate-500">
        {course.lessons.length} lessons · {minutes} min
      </p>
    </article>
  );
}
