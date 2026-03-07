import Link from "next/link";

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-4 py-24 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,color-mix(in_srgb,var(--accent)_15%,transparent),transparent)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,var(--background)_70%)]" />
        <div className="relative z-10 mx-auto max-w-4xl text-center stagger">
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-[var(--accent)]">
            Author • Coaching • Speaking
          </p>
          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-[var(--foreground)] sm:text-6xl md:text-7xl lg:text-8xl">
            Helping You Navigate the{" "}
            <span className="gradient-text">Middle of Everything.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-[var(--foreground)]/70 sm:text-xl">
            Life doesn’t break us at the beginning or the end — it refines us in
            the middle. I help individuals rediscover clarity, confidence,
            faith, and direction in seasons of transition.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/discovery"
              className="w-full rounded-full bg-[var(--accent)] px-8 py-4 text-center font-semibold text-[var(--background)] transition glow-hover sm:w-auto"
            >
              Book Your Discovery Session
            </Link>
            <Link
              href="/about"
              className="w-full rounded-full border-2 border-[var(--border)] px-8 py-4 text-center font-semibold text-[var(--foreground)] transition hover:border-[var(--accent)] hover:bg-[var(--accent)]/5 sm:w-auto"
            >
              About Oluwaseun
            </Link>
          </div>
        </div>
        <div className="relative z-0 mt-8 animate-float opacity-60">
          <div className="h-24 w-px bg-gradient-to-b from-[var(--accent)] to-transparent" />
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 border-t border-[var(--border)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-[var(--surface)]">
              {/* Using headshot from public folder */}
              <img
                src="/headshot-1.jpeg"
                alt="Oluwaseun Opoola"
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)]/60 to-transparent" />
            </div>
            <div>
              <h2 className="font-display text-3xl font-bold text-[var(--foreground)] sm:text-4xl">
                I’m Oluwaseun Opoola
              </h2>
              <p className="mt-4 text-lg font-medium text-[var(--accent)]">
                Coach, Speaker, Mentor, & Author of The Middle of Everything
              </p>
              <div className="mt-6 space-y-4 text-[var(--foreground)]/70">
                <p>
                  I am a geospatial professional with a passion for guiding
                  people through life’s defining transitions. At 40, I realized
                  something powerful: success, failure, crisis, faith, identity,
                  and reinvention are not separate chapters — they are
                  intertwined.
                </p>
                <p className="font-semibold italic text-[var(--foreground)]">
                  The “middle” season is where growth happens.
                </p>
                <p> This platform exists to help you:</p>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {[
                    "Rebuild confidence after setbacks",
                    "Clarify purpose in uncertain seasons",
                    "Strengthen faith and identity",
                    "Move forward with strategic direction",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <svg
                        className="h-5 w-5 text-[var(--accent)]"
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
              <div className="mt-10">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 font-semibold text-[var(--accent)] hover:underline"
                >
                  Read full biography
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="border-y border-[var(--border)] bg-[var(--surface)]/30 py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold text-[var(--foreground)] sm:text-4xl">
              Services & Impact
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-[var(--foreground)]/70">
              Guiding you through reinvention with strategic clarity and
              faith-driven purpose.
            </p>
          </div>
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Coaching & Mentorship",
                description:
                  "Structured conversations designed to bring clarity, direction, and measurable growth in your personal and professional life.",
                href: "/discovery",
                icon: (
                  <svg
                    className="h-8 w-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                ),
              },
              {
                title: "Speaking & Workshops",
                description:
                  "Faith-centered, transformational sessions for churches, organizations, and leadership groups seeking profound change.",
                href: "/discovery",
                icon: (
                  <svg
                    className="h-8 w-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 016-0V3a6 6 0 00-6-6 6 6 0 00-6 6v3a3 3 0 006 0z"
                    />
                  </svg>
                ),
              },
              {
                title: "Author & Thought Leadership",
                description:
                  "Insights drawn from lived experience, research, and practical life application. Explore 'The Middle of Everything'.",
                href: "https://www.amazon.co.uk/dp/B0G5K6G372",
                target: "_blank",
                icon: (
                  <svg
                    className="h-8 w-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    />
                  </svg>
                ),
              },
            ].map((feature) => (
              <Link
                key={feature.title}
                href={feature.href}
                {...(feature.target
                  ? { target: feature.target, rel: "noopener noreferrer" }
                  : {})}
                className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)]/50 p-8 transition hover:border-[var(--accent)]/50 hover:bg-[var(--surface)]"
              >
                <div className="rounded-xl bg-[var(--accent)]/10 p-3 text-[var(--accent)] w-fit group-hover:bg-[var(--accent)]/20">
                  {feature.icon}
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-[var(--foreground)]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-[var(--foreground)]/70">
                  {feature.description}
                </p>
                <span className="mt-4 inline-flex items-center text-sm font-medium text-[var(--accent)] group-hover:underline">
                  Explore →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[var(--foreground)] sm:text-4xl">
            Where you are is not where you&apos;re destined to be.
          </h2>
          <p className="mt-4 text-lg text-[var(--foreground)]/70">
            Book a discovery session or explore the bookshop. Your journey
            begins here.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/discovery"
              className="rounded-full bg-[var(--accent)] px-8 py-4 font-semibold text-[var(--background)] transition glow-hover"
            >
              Book Your Discovery Session
            </Link>
            <Link
              href="/ebooks"
              className="rounded-full border-2 border-[var(--border)] px-8 py-4 font-semibold text-[var(--foreground)] transition hover:border-[var(--accent)]"
            >
              Explore the Bookshop
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
