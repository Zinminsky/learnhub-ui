import { z } from "zod";

/**
 * Domain model for LearnHub.
 *
 * Lesson 5 (Zod): the schemas are the single source of truth.
 * TypeScript types are *inferred* from them with `z.infer`, so runtime
 * validation and compile-time types can never drift apart.
 */

export const LEVELS = ["beginner", "intermediate", "advanced", "expert"] as const;
export const LevelSchema = z.enum(LEVELS);

/** Lesson 1 (type guards): narrows a plain string to `Level`. */
export function isLevel(value: string): value is (typeof LEVELS)[number] {
  return (LEVELS as readonly string[]).includes(value);
}

export const LessonSchema = z.object({
  id: z.string(),
  title: z.string().min(1),
  /** Lesson 2 idea: a literal union instead of a free string. */
  kind: z.enum(["video", "article", "quiz"]),
  durationMinutes: z.number().int().positive(),
});

/**
 * Lesson 2 (discriminated unions): each question type has its own shape,
 * and the `type` field tells TypeScript which shape it is.
 */
export const SingleChoiceQuestionSchema = z.object({
  type: z.literal("single-choice"),
  id: z.string(),
  prompt: z.string(),
  options: z.array(z.string()).min(2),
  correctIndex: z.number().int().nonnegative(),
});

export const TrueFalseQuestionSchema = z.object({
  type: z.literal("true-false"),
  id: z.string(),
  prompt: z.string(),
  answer: z.boolean(),
});

export const MultipleChoiceQuestionSchema = z.object({
  type: z.literal("multiple-choice"),
  id: z.string(),
  prompt: z.string(),
  options: z.array(z.string()).min(2),
  correctIndexes: z.array(z.number().int().nonnegative()).min(1),
});

export const QuestionSchema = z.discriminatedUnion("type", [
  SingleChoiceQuestionSchema,
  TrueFalseQuestionSchema,
  MultipleChoiceQuestionSchema,
]);

export const QuizSchema = z.object({
  id: z.string(),
  lessonId: z.string(),
  questions: z.array(QuestionSchema).min(1),
});

export const CourseSchema = z.object({
  id: z.string(),
  slug: z.string().regex(/^[a-z0-9-]+$/, "slug must be lowercase letters, numbers and dashes"),
  title: z.string().min(1),
  summary: z.string(),
  level: LevelSchema,
  topic: z.string(),
  instructor: z.string(),
  lessons: z.array(LessonSchema).min(1),
  thumbnailUrl: z.url().optional(),
});

export const CourseListSchema = z.array(CourseSchema);

export const UserSchema = z.object({
  id: z.string(),
  name: z.string(),
  email: z.email(),
  /** courseId -> ids of completed lessons */
  progress: z.record(z.string(), z.array(z.string())),
});

// ---- Inferred types (Lesson 1 + 5) ----
export type Level = z.infer<typeof LevelSchema>;
export type Lesson = z.infer<typeof LessonSchema>;
export type Question = z.infer<typeof QuestionSchema>;
export type Quiz = z.infer<typeof QuizSchema>;
export type Course = z.infer<typeof CourseSchema>;
export type User = z.infer<typeof UserSchema>;

/**
 * Lesson 4 (utility types): a form type derived from Course
 * without repeating fields. Used by the admin form in week 5.
 */
export type CourseFormData = Omit<Course, "id" | "lessons">;
