import Link from "next/link";

interface Book {
  id: string;
  title: string;
  description: string;
  price: number | null;
  format: string;
  link?: string;
  selarLink?: string;
  isExternal?: boolean;
  image?: string;
}

const BOOKS: Book[] = [
  {
    id: "middle-of-everything",
    title:
      "The Middle of Everything: A 40-Year Journey Through Crisis, Faith, and Becoming Whole.",
    description:
      "By Oluwaseun Opoola. A compelling journey through life's hardest moments and finding a path to healing. Hardcover release on 5 Dec. 2025.",
    price: null,
    format: "Hardcover",
    link: "https://www.amazon.co.uk/dp/B0G5K6G372",
    selarLink: "https://selar.com/j7873y2353",
    isExternal: true,
    image: "/middle-of-everything.png",
  },
];

export const metadata = {
  title: "The Bookshop | coachseunopoola",
  description:
    "Literature for growth. Curated materials to provide a foundational blueprint for change. Books, e-books, and resources.",
};

export default function BooksPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="font-display text-4xl font-bold text-[var(--foreground)] sm:text-5xl">
          The Bookshop
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-[var(--foreground)]/70">
          Literature for growth. Curated materials to provide a foundational
          blueprint for change.
        </p>
      </div>

      <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {BOOKS.map((book) => (
          <article
            key={book.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition hover:border-[var(--accent)]/50"
          >
            <div className="aspect-[3/4] bg-gradient-to-br from-[var(--accent)]/20 to-[var(--surface)] flex items-center justify-center p-8 text-center relative">
              {book.image ? (
                <img
                  src={book.image}
                  alt={book.title}
                  className="absolute inset-0 w-full h-full object-cover transition duration-300 group-hover:scale-105"
                />
              ) : (
                <div className="flex flex-col items-center gap-4 text-[var(--accent)]/60">
                  <svg
                    className="h-16 w-16"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                    />
                  </svg>
                  <span className="font-display font-medium leading-tight">
                    The Middle of
                    <br />
                    Everything
                  </span>
                </div>
              )}
            </div>
            <div className="flex flex-1 flex-col p-6">
              <span className="text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
                {book.format}
              </span>
              <h2 className="mt-2 font-display text-xl font-semibold text-[var(--foreground)] group-hover:text-[var(--accent)] line-clamp-3">
                {book.title}
              </h2>
              <p className="mt-2 flex-1 text-sm text-[var(--foreground)]/70">
                {book.description}
              </p>
              <div className="mt-6 flex flex-col gap-3">
                {book.isExternal ? (
                  <>
                    <a
                      href={book.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--background)] transition glow-hover text-center"
                    >
                      Purchase via Amazon
                    </a>
                    {book.selarLink && (
                      <a
                        href={book.selarLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full rounded-full border-2 border-[var(--border)] px-5 py-2.5 text-sm font-semibold text-[var(--foreground)] transition hover:border-[var(--accent)] hover:bg-[var(--accent)]/5 text-center"
                      >
                        Purchase via Selar
                      </a>
                    )}
                  </>
                ) : (
                  <Link
                    href={`/ebooks/${book.id}/checkout`}
                    className="w-full rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--background)] transition glow-hover text-center"
                  >
                    Buy now
                  </Link>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
