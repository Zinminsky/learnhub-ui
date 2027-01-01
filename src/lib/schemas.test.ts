import { describe, expect, it } from "vitest";
import { mockCourses, mockQuizzes } from "@/data/mock-courses";
import { CourseListSchema, CourseSchema, QuizSchema, UserSchema, isLevel } from "./schemas";

describe("schemas", () => {
  it("accepts all mock courses and quizzes", () => {
    expect(CourseListSchema.safeParse(mockCourses).success).toBe(true);
    for (const quiz of mockQuizzes) {
      expect(QuizSchema.safeParse(quiz).success).toBe(true);
    }
  });

  it("rejects a course with an invalid slug", () => {
    const bad = { ...mockCourses[0], slug: "Not A Slug" };
    expect(CourseSchema.safeParse(bad).success).toBe(false);
  });

    it("rejects an invalid email", () => {
    const bad = { ...mockCourses[0], email: "Not Email" };
    expect(UserSchema.safeParse(bad).success).toBe(false);
  });

  it("rejects a question with an unknown type", () => {
    const bad = {
      id: "q",
      lessonId: "l",
      questions: [{ type: "essay", id: "x", prompt: "?" }],
    };
    expect(QuizSchema.safeParse(bad).success).toBe(false);
  });

  it("isLevel narrows strings", () => {
    expect(isLevel("beginner")).toBe(true);
    expect(isLevel("expert")).toBe(false);
  });
});
