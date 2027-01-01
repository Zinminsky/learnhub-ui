import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { mockCourses } from "@/data/mock-courses";
import { CourseCatalog } from "./CourseCatalog";

/** Lesson 13: test like a user — find things by role and label, not by class names. */
describe("CourseCatalog", () => {
  it("shows all courses initially", () => {
    render(<CourseCatalog courses={mockCourses} />);
    expect(screen.getAllByRole("article")).toHaveLength(mockCourses.length);
    expect(screen.getByText(`${mockCourses.length} courses found`)).toBeInTheDocument();
  });

  it("filters as the user types", async () => {
    const user = userEvent.setup();
    render(<CourseCatalog courses={mockCourses} />);

    await user.type(screen.getByLabelText("Search courses"), "accessib");

    expect(screen.getAllByRole("article")).toHaveLength(1);
    expect(screen.getByRole("link", { name: /Accessible Web UI/ })).toBeInTheDocument();
  });

  it("filters by level and resets", async () => {
    const user = userEvent.setup();
    render(<CourseCatalog courses={mockCourses} />);

    await user.selectOptions(screen.getByLabelText("Level"), "beginner");
    expect(screen.getByText("1 course found")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Reset" }));
    expect(screen.getAllByRole("article")).toHaveLength(mockCourses.length);
  });

  it("shows an empty state", async () => {
    const user = userEvent.setup();
    render(<CourseCatalog courses={mockCourses} />);
    await user.type(screen.getByLabelText("Search courses"), "zzz");
    expect(screen.getByText(/No courses match/)).toBeInTheDocument();
  });

    it("filters by topic", async () => {
    const user = userEvent.setup();
    render(<CourseCatalog courses={mockCourses} />);

    await user.selectOptions(screen.getByLabelText("Topic"), "React");

    expect(screen.getAllByRole("article")).toHaveLength(1);
    expect(screen.getByRole("link", { name: /React Rendering Deep Dive/ })).toBeInTheDocument();
    expect(screen.getByText("1 course found")).toBeInTheDocument();
  });
});
