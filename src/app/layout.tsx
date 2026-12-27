import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "LearnHub UI", template: "%s · LearnHub UI" },
  description: "A modern React + TypeScript e-learning platform demo.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-slate-50 text-slate-900">
        {/* Accessibility: lets keyboard users jump past the header */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:shadow"
        >
          Skip to content
        </a>
        <header className="border-b border-slate-200 bg-white">
          <nav aria-label="Main" className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <Link href="/" className="text-xl font-bold text-teal-800">
              LearnHub
            </Link>
            <ul className="flex gap-6 text-sm font-medium text-slate-700">
              <li>
                <Link href="/" className="hover:text-teal-800">
                  Courses
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-teal-800">
                  My learning
                </Link>
              </li>
            </ul>
          </nav>
        </header>
        <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-4 py-10">
          {children}
        </main>
        <footer className="border-t border-slate-200 py-6 text-center text-xs text-slate-500">
          LearnHub UI · portfolio project built with Next.js, React and TypeScript
        </footer>
      </body>
    </html>
  );
}
