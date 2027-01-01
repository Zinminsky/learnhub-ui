import type { Course, Level } from "./schemas";

export type CourseFilters = {
  query: string;
  level: Level | "all";
  topic: string;
};

export const defaultFilters: CourseFilters = { query: "", level: "all", topic: "all" };

/**
 * Pure function: easy to unit-test and reusable on server or client.
 * Matches the query against title, summary and topic (case-insensitive).
 */
export function filterCourses(courses: readonly Course[], filters: CourseFilters): Course[] {
  const query = filters.query.trim().toLowerCase();

  return courses.filter((course) => {
    const matchesLevel = filters.level === "all" || course.level === filters.level;
    if (!matchesLevel) return false;
    if (query === "") return true;

    return [course.title, course.summary, course.topic].some((text) => text.toLowerCase().includes(query));
  });
}
