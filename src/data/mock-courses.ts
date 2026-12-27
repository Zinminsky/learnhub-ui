import type { Course, Quiz } from "@/lib/schemas";

/**
 * Demo data only. Lesson 4: `satisfies` checks the shape against the type
 * while keeping the exact literal types of the values.
 */
export const mockCourses = [
  {
    id: "c1",
    slug: "html-css-foundations",
    title: "HTML & CSS Foundations",
    summary: "Semantic HTML, modern layout with Flexbox and Grid, and responsive design.",
    level: "beginner",
    topic: "Web basics",
    instructor: "Demo Instructor",
    lessons: [
      { id: "c1-l1", title: "Semantic HTML", kind: "article", durationMinutes: 12 },
      { id: "c1-l2", title: "Flexbox in practice", kind: "video", durationMinutes: 18 },
      { id: "c1-l3", title: "CSS Grid layouts", kind: "video", durationMinutes: 22 },
      { id: "c1-l4", title: "Check your knowledge", kind: "quiz", durationMinutes: 5 },
    ],
  },
  {
    id: "c2",
    slug: "typescript-for-react",
    title: "TypeScript for React Developers",
    summary: "Unions, generics and utility types for safer React components.",
    level: "intermediate",
    topic: "TypeScript",
    instructor: "Demo Instructor",
    lessons: [
      { id: "c2-l1", title: "Thinking in types", kind: "article", durationMinutes: 15 },
      { id: "c2-l2", title: "Discriminated unions", kind: "video", durationMinutes: 20 },
      { id: "c2-l3", title: "Generic components", kind: "video", durationMinutes: 25 },
      { id: "c2-l4", title: "Quiz: types", kind: "quiz", durationMinutes: 6 },
    ],
  },
  {
    id: "c3",
    slug: "react-rendering-deep-dive",
    title: "React Rendering Deep Dive",
    summary: "How React renders, why components re-render, and how to profile them.",
    level: "advanced",
    topic: "React",
    instructor: "Demo Instructor",
    lessons: [
      { id: "c3-l1", title: "Render and commit", kind: "article", durationMinutes: 14 },
      { id: "c3-l2", title: "Profiling with DevTools", kind: "video", durationMinutes: 24 },
      { id: "c3-l3", title: "Memoization trade-offs", kind: "article", durationMinutes: 16 },
    ],
  },
  {
    id: "c4",
    slug: "accessible-web-ui",
    title: "Accessible Web UI (WCAG 2.2)",
    summary: "Keyboard support, focus management and ARIA for real-world components.",
    level: "intermediate",
    topic: "Accessibility",
    instructor: "Demo Instructor",
    lessons: [
      { id: "c4-l1", title: "WCAG 2.2 in 15 minutes", kind: "article", durationMinutes: 15 },
      { id: "c4-l2", title: "Keyboard navigation", kind: "video", durationMinutes: 19 },
      { id: "c4-l3", title: "Accessible modals", kind: "video", durationMinutes: 21 },
    ],
  },
  {
    id: "c5",
    slug: "ui-performance",
    title: "Web UI Performance & Core Web Vitals",
    summary: "Measure and improve LCP, INP and CLS on real interfaces.",
    level: "advanced",
    topic: "Performance",
    instructor: "Demo Instructor",
    lessons: [
      { id: "c5-l1", title: "Core Web Vitals explained", kind: "article", durationMinutes: 13 },
      { id: "c5-l2", title: "Fixing slow LCP", kind: "video", durationMinutes: 23 },
    ],
  },
] satisfies Course[];

export const mockQuizzes = [
  {
    id: "q1",
    lessonId: "c2-l4",
    questions: [
      {
        type: "single-choice",
        id: "q1-1",
        prompt: "Which type should you prefer over `any` for unknown input?",
        options: ["object", "unknown", "never", "void"],
        correctIndex: 1,
      },
      {
        type: "true-false",
        id: "q1-2",
        prompt: "TypeScript types still exist at runtime.",
        answer: false,
      },
    ],
  },
] satisfies Quiz[];
