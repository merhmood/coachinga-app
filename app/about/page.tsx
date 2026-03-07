import Link from "next/link";

export const metadata = {
  title: "About Oluwaseun Opoola | Coach, Speaker, Mentor",
  description:
    "Learn about Oluwaseun Opoola - coach, speaker, mentor, and author dedicated to helping individuals navigate the defining middle seasons of life.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      {/* Bio Header */}
      <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
        <div className="space-y-8">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[var(--surface)]">
            <img
              src="/headshot-1.jpeg"
              alt="Oluwaseun Opoola"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="relative aspect-square overflow-hidden rounded-2xl bg-[var(--surface)]">
            <img
              src="/headshot-2.jpeg"
              alt="Oluwaseun Opoola speaking"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="space-y-8">
          <div>
            <h1 className="font-display text-4xl font-bold text-[var(--foreground)] sm:text-5xl">
              Oluwaseun Opoola
            </h1>
            <p className="mt-4 text-xl font-medium text-[var(--accent)]">
              Coach, Speaker, Mentor, & Author
            </p>
          </div>

          <div className="prose prose-invert prose-lg text-[var(--foreground)]/80">
            <p>
              Oluwaseun Opoola is a coach, speaker, mentor, and author dedicated
              to helping individuals navigate the defining “middle” seasons of
              life — the periods of uncertainty, transition, reinvention, and
              rediscovery that shape who we ultimately become.
            </p>
            <p>
              With over a decade of professional experience in geospatial
              analytics and public-sector leadership in the United Kingdom,
              Oluwaseun brings analytical precision and strategic clarity into
              the personal development space. His cross-cultural journey across
              Africa and the UK has shaped his perspective on identity,
              resilience, faith, and purpose.
            </p>
            <p>
              His debut book,{" "}
              <span className="italic text-[var(--accent)]">
                The Middle of Everything: A 40-Year Journey Through Crisis,
                Faith, and Becoming Whole
              </span>
              , reflects deeply personal lessons on failure, faith, and forward
              momentum. It serves as both a memoir and a roadmap for anyone
              feeling &quot;stuck&quot; in a transition season.
            </p>
            <p>
              Seun&apos;s work focuses on helping individuals rebuild
              self-worth, clarify purpose, and rediscover identity during
              mid-life and identity-defining seasons. He believes that the
              middle is not just a place of waiting, but a place of becoming.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 pt-6">
            <Link
              href="/discovery"
              className="rounded-full bg-[var(--accent)] px-8 py-4 font-semibold text-[var(--background)] transition glow-hover"
            >
              Book a Session
            </Link>
            <Link
              href="/ebooks"
              className="rounded-full border-2 border-[var(--border)] px-8 py-4 font-semibold text-[var(--foreground)] transition hover:border-[var(--accent)]"
            >
              Explore the Bookshop
            </Link>
          </div>
        </div>
      </div>

      {/* Footer Navigation */}
      <div className="mt-24 border-t border-[var(--border)] pt-12 text-center">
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
