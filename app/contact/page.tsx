import Link from "next/link";
import { Instagram, Youtube, Music2, Twitter } from "lucide-react";

export const metadata = {
  title: "Contact Us | coachseunopoola",
  description:
    "Get in touch with Oluwaseun Opoola for coaching, speaking, or collaborations.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="font-display text-4xl font-bold text-[var(--foreground)] sm:text-5xl">
          Get in Touch
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-[var(--foreground)]/70">
          Whether you have a question about coaching, want to book a speaking
          engagement, or simply want to share your journey, I&apos;d love to
          hear from you.
        </p>
      </div>

      <div className="mt-16 grid gap-12 lg:grid-cols-2">
        <div className="space-y-10">
          <section>
            <h2 className="text-xl font-bold text-[var(--foreground)]">
              Contact Information
            </h2>
            <div className="mt-6 space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent)]/10 text-[var(--accent)] text-2xl">
                  ✉️
                </div>
                <div>
                  <p className="text-sm font-medium text-[var(--foreground)]/50">
                    Email
                  </p>
                  <a
                    href="mailto:info@coachseunopoola.co.uk"
                    className="text-lg font-semibold text-[var(--accent)] hover:underline"
                  >
                    info@coachseunopoola.co.uk
                  </a>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[var(--foreground)]">
              Follow the Journey
            </h2>
            <p className="mt-4 text-[var(--foreground)]/70">
              Stay updated and inspired across these platforms where I share
              insights on life transitions, faith, and reinvention.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              {[
                {
                  label: "Instagram",
                  href: "https://www.instagram.com/oluwaseunlifted/",
                  icon: Instagram,
                },
                {
                  label: "X (Twitter)",
                  href: "https://x.com/Singapore6",
                  icon: Twitter,
                },
                {
                  label: "YouTube",
                  href: "http://www.youtube.com/@agreementpodcast",
                  icon: Youtube,
                },
                {
                  label: "Spotify",
                  href: "https://open.spotify.com/user/31gy327g4va3p4yzaitzua3hkloq",
                  icon: "/spotify-logo.png",
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full border border-[var(--border)] px-6 py-2 text-sm font-medium text-[var(--foreground)]/80 transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  {typeof social.icon === "string" ? (
                    <span
                      className="h-4 w-4 bg-current transition-colors"
                      style={{
                        maskImage: `url(${social.icon})`,
                        WebkitMaskImage: `url(${social.icon})`,
                        maskSize: "contain",
                        WebkitMaskSize: "contain",
                        maskRepeat: "no-repeat",
                        WebkitMaskRepeat: "no-repeat",
                      }}
                    />
                  ) : (
                    <social.icon size={18} />
                  )}
                  {social.label}
                </a>
              ))}
            </div>
          </section>
        </div>

        <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8 sm:p-10 shadow-xl">
          <h2 className="text-2xl font-bold text-[var(--foreground)]">
            Direct Access
          </h2>
          <p className="mt-4 text-[var(--foreground)]/70">
            For a more direct path to professional guidance, I recommend booking
            a Discovery Session. It&apos;s the fastest way to gain clarity on
            your current season.
          </p>
          <div className="mt-8 space-y-6">
            <Link
              href="/discovery"
              className="block w-full rounded-full bg-[var(--accent)] px-8 py-4 text-center font-semibold text-[var(--background)] transition glow-hover"
            >
              Book a Discovery Session
            </Link>
            <p className="text-center text-sm text-[var(--foreground)]/50">
              Average response time for emails is 24-48 hours.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
