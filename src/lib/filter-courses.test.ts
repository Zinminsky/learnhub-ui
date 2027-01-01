import { describe, expect, it } from "vitest";
import { mockCourses } from "@/data/mock-courses";
import { defaultFilters, filterCourses } from "./filter-courses";

describe("filterCourses", () => {
  it("returns all courses with default filters", () => {
    expect(filterCourses(mockCourses, defaultFilters)).toHaveLength(mockCourses.length);
  });

  it("filters by level", () => {
    const result = filterCourses(mockCourses, { query: "", level: "advanced", topic: "all" });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((c) => c.level === "advanced")).toBe(true);
  });

  it("filters by topic", () => {
    const result = filterCourses(mockCourses, { query: "", level: "all", topic: "TypeScript" });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((c) => c.topic === "TypeScript")).toBe(true);
  });

  it("searches title, summary and topic, ignoring case and spaces", () => {
    const result = filterCourses(mockCourses, { query: "  TYPESCRIPT ", level: "all", topic: "all" });
    expect(result.map((c) => c.slug)).toContain("typescript-for-react");
  });

  it("combines query and level", () => {
    const result = filterCourses(mockCourses, { query: "typescript", level: "beginner", topic: "all" });
    expect(result).toEqual([]);
  });
});