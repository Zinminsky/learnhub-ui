import type { AsyncState } from "./async-state";
import { assertNever } from "./async-state";
import type { Course } from "./schemas";
import type { Question } from "./schemas";

export function statusMessage(state: AsyncState<Course[]>): string {
  switch (state.status) {
    case "idle":
      return "Nothing loaded yet";
    case "loading":
      return "Loading courses…";
    case "error":
      return `Error: ${state.error.message}`;
    case "success":
      return `${state.data.length} courses loaded`;
    default:
      return assertNever(state);
  }
}

export function describeQuestion(q: Question): string {
  switch (q.type) {
    case "single-choice":
      return `Single choice: ${q.prompt} (${q.options.length} options)`;
    case "true-false":
      return `True/false: ${q.prompt}`;
    case "multiple-choice": // only if you did Exercise 3
      return `Multiple choice: ${q.prompt} (${q.correctIndexes.length} correct)`;
    default:
      return assertNever(q);
  }
}