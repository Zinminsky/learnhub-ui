"use client";

import { useId, useMemo, useState } from "react";
import type { Course, Level } from "@/lib/schemas";
import { LEVELS, isLevel } from "@/lib/schemas";
import { defaultFilters, filterCourses, type CourseFilters } from "@/lib/filter-courses";
import { CourseCard } from "./CourseCard";
import { Button } from "@/components/ui/Button";

/**
 * Client Component (Lesson 12 preview): it needs state and event handlers,
 * so it runs in the browser. The data is loaded on the server and passed in.
 */
export function CourseCatalog({ courses }: { courses: Course[] }) {
  const [filters, setFilters] = useState<CourseFilters>(defaultFilters);
  const searchId = useId();
  const levelId = useId();
  const topicId = useId(); 

  // Lesson 7: filtering 5 items is cheap, so useMemo is optional here.
  // Try removing it and profiling — a good interview talking point.
  const visible = useMemo(() => filterCourses(courses, filters), [courses, filters]);
  const topics = useMemo(() => [...new Set(courses.map((c) => c.topic))].sort(), [courses]);

  return (
    <section aria-labelledby="catalog-heading">
      <h2 id="catalog-heading" className="mb-4 text-2xl font-bold text-slate-900">
        Course catalog
      </h2>

      <form
        role="search"
        className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="flex-1">
          <label htmlFor={searchId} className="mb-1 block text-sm font-medium text-slate-700">
            Search courses
          </label>
          <input
            id={searchId}
            type="search"
            value={filters.query}
            onChange={(e) => setFilters((f) => ({ ...f, query: e.target.value }))}
            placeholder="e.g. TypeScript, accessibility"
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-teal-700"
          />
        </div>
        <div>
          <label htmlFor={levelId} className="mb-1 block text-sm font-medium text-slate-700">
            Level
          </label>
          <select
            id={levelId}
            value={filters.level}
            onChange={(e) => {
              // Lesson 1 (narrowing): a type guard instead of an unsafe `as` cast.
              const value = e.target.value;
              const level: Level | "all" = isLevel(value) ? value : "all";
              setFilters((f) => ({ ...f, level }));
            }}
            className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-teal-700"
          >
            <option value="all">All levels</option>
            {LEVELS.map((level) => (
              <option key={level} value={level}>
                {level[0].toUpperCase() + level.slice(1)}
              </option>
            ))}
          </select>
        </div>

        {/* NEW: topic dropdown */}
        <div>
          <label htmlFor={topicId} className="mb-1 block text-sm font-medium text-slate-700">
            Topic
          </label>
          <select
            id={topicId}
            value={filters.topic}
            onChange={(e) => setFilters((f) => ({ ...f, topic: e.target.value }))}
            className="rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-teal-700"
          >
            <option value="all">All topics</option>
            {topics.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
        </div>

        <Button variant="secondary" onClick={() => setFilters(defaultFilters)}>
          Reset
        </Button>
      </form>

      {/* aria-live announces the result count to screen-reader users as they type */}
      <p aria-live="polite" className="mb-4 text-sm text-slate-600">
        {visible.length} {visible.length === 1 ? "course" : "courses"} found
      </p>

      {visible.length > 0 ? (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((course) => (
            <li key={course.id}>
              <CourseCard course={course} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-lg border border-dashed border-slate-300 p-8 text-center text-slate-600">
          No courses match your search. Try another keyword or level.
        </p>
      )}
    </section>
  );
}
