import type { Metadata } from "next";

export const metadata: Metadata = { title: "My learning" };

export default function DashboardPage() {
  return (
    <section className="max-w-2xl">
      <h1 className="mb-3 text-3xl font-bold">My learning</h1>
      <p className="text-slate-600">
        Coming in week 4: your progress, completed courses and weekly activity chart.
      </p>
    </section>
  );
}
