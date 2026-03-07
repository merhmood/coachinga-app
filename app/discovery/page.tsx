import Link from "next/link";

export const metadata = {
  title: "Discovery Session | coachseunopoola",
  description:
    "Book a 45-minute clarity conversation with Coach Seun Opoola to identify where you are and your next strategic step.",
};

export default function DiscoveryPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="font-display text-4xl font-bold text-[var(--foreground)] sm:text-5xl">
          Discovery Session
        </h1>
        <div className="mx-auto mt-6 max-w-2xl space-y-4 text-lg text-[var(--foreground)]/70">
          <p>
            The Discovery Session is a structured 45-minute clarity conversation
            designed to help you identify where you are, what’s holding you
            back, and what your next strategic step should be.
          </p>
          <p className="font-semibold text-[var(--foreground)]">
            This is not casual advice. This is focused, intentional, and
            outcome-driven.
          </p>
        </div>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-2">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/50 p-8 transition hover:border-[var(--accent)]/30">
          <h2 className="font-display text-xl font-semibold text-[var(--foreground)]">
            What We Explore:
          </h2>
          <ul className="mt-4 space-y-3 text-[var(--foreground)]/70">
            {[
              "Your current life or leadership challenge",
              "Emotional and mental barriers",
              "Faith alignment and identity clarity",
              "Strategic next steps",
              "Accountability framework",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <svg
                  className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/50 p-8 transition hover:border-[var(--accent)]/30">
          <h2 className="font-display text-xl font-semibold text-[var(--foreground)]">
            Who This Is For:
          </h2>
          <ul className="mt-4 space-y-3 text-[var(--foreground)]/70">
            {[
              "Professionals navigating transition",
              "Individuals facing mid-life uncertainty",
              "Emerging leaders seeking clarity",
              "Faith-driven individuals desiring structured growth",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <svg
                  className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-12 rounded-2xl border-2 border-[var(--accent)]/20 bg-[var(--accent)]/5 p-8 text-center sm:p-10">
        <h2 className="font-display text-2xl font-bold text-[var(--foreground)]">
          Ready to Move Forward?
        </h2>
        <p className="mt-3 text-[var(--foreground)]/70">
          If you’re in the middle of something — career shift, identity crisis,
          or spiritual transition — don&apos;t navigate it alone.
        </p>
        <div className="mt-8 flex flex-col items-center gap-4">
          <a
            href="mailto:info@coachseunopoola.co.uk"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-8 py-4 font-bold text-[var(--background)] transition glow-hover"
          >
            info@coachseunopoola.co.uk
          </a>
          <p className="text-sm text-[var(--foreground)]/60">
            Email to schedule your session or inquire about speaking
            engagements.
          </p>
        </div>
      </div>

      <div className="mt-12 text-center">
        <Link
          href="/"
          className="text-sm font-medium text-[var(--accent)] hover:underline"
        >
          ← Back to home
        </Link>
      </div>
    </div>
  );
}
