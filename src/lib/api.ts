import type { z } from "zod";
import { mockCourses } from "@/data/mock-courses";
import { CourseListSchema, type Course } from "./schemas";

/**
 * Lesson 3 (generics) + Lesson 5 (Zod).
 * A typed fetch helper for when LearnHub talks to a real API.
 * The return type is inferred from the schema you pass in.
 */
export async function fetchJson<S extends z.ZodType>(
  url: string,
  schema: S,
  init?: RequestInit,
): Promise<z.infer<S>> {
  const res = await fetch(url, init);
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status} ${res.statusText}`);
  }
  return schema.parse(await res.json());
}

/**
 * Mock data layer. Validating mock data with the same schema a real API
 * would use means swapping in a backend later is a one-line change.
 */
export async function getCourses(): Promise<Course[]> {
  return CourseListSchema.parse(mockCourses);
}

export async function getCourseBySlug(slug: string): Promise<Course | undefined> {
  const courses = await getCourses();
  return courses.find((course) => course.slug === slug);
}

export function totalDuration(course: Pick<Course, "lessons">): number {
  return course.lessons.reduce((sum, lesson) => sum + lesson.durationMinutes, 0);
}
