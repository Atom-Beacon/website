import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, BookOpen, Loader2, ExternalLink } from "lucide-react";

interface Rating {
  score: number;
  description: string;
}

interface Book {
  rank: number;
  title: string;
  subtitle?: string;
  authors: string;
  year: number | string;
  publisher: string;
  link?: string;
  summary: string;
  why_read: string;
  ratings: {
    nuclear_support: Rating;
    ease_of_reading: Rating;
    historical_importance: Rating;
  };
  first_read: boolean;
  best_for: string[];
  what_youll_learn: string[];
  cross_references: string[];
}

interface BooksFeed {
  meta?: { title?: string; generated_at?: string; curator?: string };
  books: Book[];
}

const formatDate = (iso?: string) => {
  if (!iso) return null;
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? iso
    : d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
};

const Books = () => {
  const [feed, setFeed] = useState<BooksFeed | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`/data/books.json?t=${Date.now()}`);
        if (!res.ok) throw new Error("failed");
        setFeed((await res.json()) as BooksFeed);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const books = [...(feed?.books ?? [])].sort((a, b) => a.rank - b.rank);

  return (
    <div className="container py-12">
      <div className="max-w-4xl mx-auto">
        <Link to="/learn" className="inline-flex items-center gap-2 text-primary hover:underline mb-6 text-sm font-medium">
          <ArrowLeft className="h-4 w-4" /> Back to Learn
        </Link>

        <h1 className="font-heading text-4xl font-bold text-foreground mb-2">Nuclear Energy Book Guide</h1>
        <p className="text-muted-foreground text-lg mb-2">
          A curated reading list for anyone who wants to go deeper — from complete newcomers to readers who already know
          the basics. Every entry includes an honest read on how supportive, how approachable, and how important the
          book is.
        </p>
        {feed?.meta?.generated_at && (
          <p className="text-xs text-muted-foreground mb-10">
            List updated {formatDate(feed.meta.generated_at)} · {books.length} books
          </p>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 text-primary animate-spin" />
            <span className="ml-3 text-muted-foreground">Loading the reading list...</span>
          </div>
        ) : error ? (
          <p className="text-center py-12 text-muted-foreground">The book list could not be loaded. Please try again.</p>
        ) : (
          <div className="space-y-8">
            {books.map((book) => (
              <article key={`${book.rank}-${book.title}`} className="retro-card">
                <div className="flex items-start gap-4">
                  <div className="shrink-0 flex flex-col items-center gap-2">
                    <span className="font-heading text-3xl font-bold text-primary">{book.rank}.</span>
                    <BookOpen className="h-6 w-6 text-secondary" />
                  </div>
                  <div className="flex-1">
                    <h2 className="font-heading text-2xl font-semibold text-foreground mb-1">
                      {book.link ? (
                        <a
                          href={book.link}
                          target="_blank"
                          rel="noopener noreferrer sponsored"
                          className="hover:text-primary transition-colors inline-flex items-start gap-1"
                        >
                          <span>
                            {book.title}
                            {book.subtitle ? `: ${book.subtitle}` : ""}
                          </span>
                          <ExternalLink className="h-4 w-4 mt-1.5 shrink-0" />
                        </a>
                      ) : (
                        <>
                          {book.title}
                          {book.subtitle ? `: ${book.subtitle}` : ""}
                        </>
                      )}
                    </h2>
                    <p className="text-sm text-muted-foreground mb-4">
                      {book.authors} · {book.year} · {book.publisher}
                    </p>

                    <p className="text-muted-foreground leading-relaxed mb-4">{book.summary}</p>

                    <p className="text-foreground leading-relaxed mb-4">
                      <span className="font-semibold">Why read it:</span> {book.why_read}
                    </p>

                    <div className="rounded-lg bg-muted/60 p-4 mb-4">
                      <h3 className="font-heading font-semibold text-foreground mb-2 text-sm uppercase tracking-wide">
                        Ratings
                      </h3>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        <li>
                          🟢 Nuclear Support: {book.ratings.nuclear_support.score}/10 — {book.ratings.nuclear_support.description}
                        </li>
                        <li>
                          📖 Ease of Reading: {book.ratings.ease_of_reading.score}/10 — {book.ratings.ease_of_reading.description}
                        </li>
                        <li>
                          🏛️ Historical Importance: {book.ratings.historical_importance.score}/10 —{" "}
                          {book.ratings.historical_importance.description}
                        </li>
                        <li>⭐ First Read: {book.first_read ? "Yes" : "No"}</li>
                        <li>🎯 Best For: {book.best_for.join(" · ")}</li>
                      </ul>
                    </div>

                    <p className="text-sm text-muted-foreground mb-2">
                      <span className="font-semibold text-foreground">What you'll learn:</span>{" "}
                      {book.what_youll_learn.join(" · ")}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      <span className="font-semibold text-foreground">Cross-references:</span>{" "}
                      {book.cross_references.join(" · ")}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="mt-10 p-4 rounded-lg bg-muted text-center">
          <p className="text-sm text-muted-foreground">
            📚 Book links may be affiliate links. Titles are selected on merit, and listing a book is not an endorsement
            of every claim it makes.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Books;
