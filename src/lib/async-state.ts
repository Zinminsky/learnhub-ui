/**
 * Lesson 2 (discriminated unions) + Lesson 3 (generics).
 *
 * One generic type that models every async request in the UI.
 * TypeScript will not let you read `data` unless status is "success".
 */
export type AsyncState<T, E = Error> =
  { status: "idle" } | { status: "loading" } | { status: "error"; error: E } | { status: "success"; data: T };

/** Exhaustiveness helper: compile error if a union case is not handled. */
export function assertNever(value: never): never {
  throw new Error(`Unhandled case: ${JSON.stringify(value)}`);
}
