import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCourseBySlug, getCourses, totalDuration } from "@/lib/api";
import type { Lesson } from "@/lib/schemas";
import { LevelBadge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";

/** Prerender every course page at build time. */
export async function generateStaticParams() {
  const courses = await getCourses();
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata(props: PageProps<"/courses/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const course = await getCourseBySlug(slug);
  return { title: course?.title ?? "Course not found" };
}

const kindLabel: Record<Lesson["kind"], string> = {
  video: "Video",
  article: "Article",
  quiz: "Quiz",
};

export default async function CoursePage(props: PageProps<"/courses/[slug]">) {
  // In this Next.js version `params` is a Promise.
  const { slug } = await props.params;
  const course = await getCourseBySlug(slug);
  if (!course) notFound();

  // Week 4: replace with the real learner's progress.
  const completed = 0;

  return (
    <article className="max-w-3xl">
      <Link href="/" className="mb-6 inline-block text-sm text-teal-800 hover:underline">
        ← All courses
      </Link>
      <div className="mb-3 flex items-center gap-2">
        <LevelBadge level={course.level} />
        <span className="text-sm text-slate-500">{course.topic}</span>
      </div>
      <h1 className="mb-3 text-3xl font-bold text-slate-900">{course.title}</h1>
      <p className="mb-2 text-lg text-slate-600">{course.summary}</p>
      <p className="mb-6 text-sm text-slate-500">
        {course.lessons.length} lessons · {totalDuration(course)} min · {course.instructor}
      </p>

      <div className="mb-8 max-w-sm">
        <ProgressBar label="Course progress" value={completed} max={course.lessons.length} />
      </div>

      <h2 className="mb-3 text-xl font-semibold">Lessons</h2>
      <ol className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
        {course.lessons.map((lesson, index) => (
          <li key={lesson.id} className="flex items-center justify-between px-5 py-4">
            <span>
              <span className="mr-3 text-slate-400">{index + 1}.</span>
              {lesson.title}
            </span>
            <span className="text-sm text-slate-500">
              {kindLabel[lesson.kind]} · {lesson.durationMinutes} min
            </span>
          </li>
        ))}
      </ol>
    </article>
  );
}
