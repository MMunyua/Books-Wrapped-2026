import { useEffect, useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  BookMarked,
  BookOpen,
  Check,
  Globe2,
  Library,
  Rainbow,
  Sparkles,
  Trophy,
} from "lucide-react";
import AppShell from "./components/AppShell";
import SlideFrame from "./components/SlideFrame";
import WorldMap from "./components/WorldMap";
import { sampleBooks } from "./data/sampleBooks";
import { fetchBooks } from "./services/bookService";
import { isSupabaseConfigured } from "./lib/supabase";
import { calculateBookStatistics } from "./utils/bookStatistics";
import type { Book } from "./types/book";

const useSupabase = import.meta.env.VITE_USE_SUPABASE === "true";
const slideCount = 6;

function App() {
  const [slide, setSlide] = useState(0);
  const [books, setBooks] = useState<Book[]>(useSupabase ? [] : sampleBooks);
  const [loading, setLoading] = useState(useSupabase);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!useSupabase) return;
    if (!isSupabaseConfigured) {
      setError(
        "Supabase mode is enabled, but your URL or publishable key is missing. Check your .env file.",
      );
      setLoading(false);
      return;
    }
    fetchBooks()
      .then(setBooks)
      .catch((reason: unknown) =>
        setError(
          reason instanceof Error
            ? reason.message
            : "Something went wrong while loading books.",
        ),
      )
      .finally(() => setLoading(false));
  }, []);

  const stats = useMemo(() => calculateBookStatistics(books), [books]);

  const next = () =>
    setSlide((current) => Math.min(current + 1, slideCount - 1));
  const previous = () => setSlide((current) => Math.max(current - 1, 0));
  const restart = () => setSlide(0);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" || event.key === " ") next();
      if (event.key === "ArrowLeft") previous();
      if (event.key === "Home") restart();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  if (loading) {
    return (
      <div className="state-screen">
        <div className="loading-orb" />
        <p className="eyebrow">OPENING YOUR BOOKSHELF</p>
        <h1>Gathering your stories…</h1>
        <p>Connecting to your Supabase collection.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="state-screen">
        <div className="state-icon">!</div>
        <p className="eyebrow">WE HIT A BOOKMARK</p>
        <h1>Couldn't load your collection.</h1>
        <p className="state-message">{error}</p>
        <p className="small-note">
          Check your environment variables, relationship name and Supabase
          SELECT policies, then restart the dev server.
        </p>
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="state-screen">
        <div className="state-icon">
          <BookOpen />
        </div>
        <p className="eyebrow">AN EMPTY BOOKSHELF?</p>
        <h1>No books came back.</h1>
        <p>
          Check that your table has records and that your Supabase read policy
          permits this request.
        </p>
      </div>
    );
  }

  return (
    <AppShell
      current={slide}
      total={slideCount}
      onNext={next}
      onPrevious={previous}
      onRestart={restart}
      onHome={restart}
    >
      <AnimatePresence mode="wait">
        {slide === 0 && (
          <SlideFrame
            key="intro"
            eyebrow="A YEAR-IN-BOOKS COLLECTION RETROSPECTIVE"
            className="intro-slide"
          >
            <div className="intro-art" aria-hidden="true">
              <div className="book-stack book-stack-one">
                <span>STORIES</span>
              </div>
              <div className="book-stack book-stack-two">
                <span>WORLDS</span>
              </div>
              <div className="book-stack book-stack-three">
                <span>
                  BETWEEN
                  <br />
                  THE LINES
                </span>
              </div>
              <div className="sparkle sparkle-one">✳</div>
              <div className="sparkle sparkle-two">✦</div>
            </div>
            <div className="intro-copy">
              <p className="overline">YOUR SHELF. YOUR STORIES.</p>
              <h1 className="hero-title">
                Books
                <br />
                <em>Wrapped.</em>
              </h1>
              <p className="hero-description">
                A little look at the books you collect, the authors you return
                to, and the places your reading takes you.
              </p>
              <button className="primary-button" onClick={next}>
                Open your wrapped <ArrowRight size={17} />
              </button>
              <p className="micro-copy">
                MADE FROM YOUR BOOK COLLECTION · 2026 EDITION
              </p>
            </div>
          </SlideFrame>
        )}

        {slide === 1 && (
          <SlideFrame
            key="collection"
            eyebrow="01 / THE COLLECTION"
            title="A shelf full of possibilities."
            subtitle="Every book is a world. Here's how your collection stacks up."
            className="collection-slide"
          >
            <div className="stats-grid">
              <div className="stat-card stat-large">
                <span className="stat-label">BOOKS IN YOUR COLLECTION</span>
                <strong>{stats.totalBooks}</strong>
                <span className="stat-foot">
                  <Library size={15} /> Your complete bookshelf
                </span>
              </div>
              <div className="stat-card stat-read">
                <span className="stat-label">READ</span>
                <strong>{stats.readBooks}</strong>
                <span className="stat-foot">
                  <Check size={15} /> Stories explored
                </span>
              </div>
              <div className="stat-card stat-reading">
                <span className="stat-label">CURRENTLY READING</span>
                <strong>{stats.readingBooks}</strong>
                <span className="stat-foot">
                  <BookOpen size={15} /> In progress
                </span>
              </div>
              <div className="stat-card stat-unread">
                <span className="stat-label">STILL TO READ</span>
                <strong>{stats.unreadBooks}</strong>
                <span className="stat-foot">
                  <BookMarked size={15} /> Worlds waiting
                </span>
              </div>
            </div>
            <div className="completion-panel">
              <div>
                <span className="stat-label">COLLECTION COMPLETION</span>
                <strong>{stats.readingPercentage}%</strong>
              </div>
              <div className="completion-track">
                <span style={{ width: `${stats.readingPercentage}%` }} />
              </div>
              <p>
                {stats.readBooks} read out of {stats.totalBooks} books in your
                collection.
              </p>
            </div>
          </SlideFrame>
        )}

        {slide === 2 && (
          <SlideFrame
            key="authors"
            eyebrow="02 / YOUR BOOKSHELF"
            title="The authors on repeat."
            subtitle="The five authors with the most books on your shelf. Ties go to authors with more read books, then more currently-reading books, then more unread books."
            className="authors-slide"
          >
            <div className="author-list">
              {stats.topAuthors.map((author, index) => (
                <div className="author-row" key={author.id}>
                  <span className="author-rank">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="author-avatar">
                    {author.name
                      .split(" ")
                      .filter(Boolean)
                      .slice(0, 2)
                      .map((part) => part[0])
                      .join("")
                      .toUpperCase()}
                  </div>
                  <div className="author-info">
                    <strong>{author.name}</strong>
                    <span>
                      <Globe2 size={12} /> {author.country}
                    </span>
                  </div>
                  <div className="author-count">
                    <strong>{author.bookCount}</strong>
                    <span>{author.bookCount === 1 ? "BOOK" : "BOOKS"}</span>
                    <small>
                      {author.readCount} read · {author.readingCount} reading ·{" "}
                      {author.unreadCount} unread
                    </small>
                  </div>
                </div>
              ))}
              {stats.topAuthors.length === 0 && (
                <p>No author details are available for this collection.</p>
              )}
            </div>
            <div className="insight-strip">
              <Trophy size={17} />
              <span>
                Your bookshelf has a few familiar voices and plenty of room for
                new ones.
              </span>
            </div>
          </SlideFrame>
        )}

        {slide === 3 && (
          <SlideFrame
            key="world"
            eyebrow="03 / YOUR LITERARY WORLD"
            title="Your reading has roots everywhere."
            subtitle={`${stats.uniqueCountries} ${stats.uniqueCountries === 1 ? "country" : "countries"} represented by the authors in your collection.`}
            className="world-slide"
          >
            <WorldMap countries={stats.countryDistribution} />
            <div className="country-list">
              {stats.countryDistribution.slice(0, 8).map((item, index) => (
                <div className="country-item" key={item.country}>
                  <span className="country-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <strong>{item.country}</strong>
                  <span>
                    {item.bookCount} {item.bookCount === 1 ? "book" : "books"}
                  </span>
                </div>
              ))}
            </div>
          </SlideFrame>
        )}

        {slide === 4 && (
          <SlideFrame
            key="highlights"
            eyebrow="04 / LITERARY HIGHLIGHTS"
            title="A little bit of everything."
            subtitle="The genres and categories that shape your bookshelf."
            className="highlights-slide"
          >
            <div className="highlight-total">
              <span>YOUR MOST-COLLECTED CATEGORY</span>
              <strong>
                {stats.categoryDistribution[0]?.category ?? "Not categorised"}
              </strong>
              <small>
                {stats.categoryDistribution[0]?.bookCount ?? 0} books in this
                category
              </small>
            </div>
            <div className="category-list">
              {stats.categoryDistribution.slice(0, 6).map((item, index) => {
                const max = stats.categoryDistribution[0]?.bookCount || 1;
                return (
                  <div className="category-row" key={item.category}>
                    <div className="category-heading">
                      <span>{item.category}</span>
                      <b>{item.bookCount}</b>
                    </div>
                    <div className="category-track">
                      <span
                        style={{ width: `${(item.bookCount / max) * 100}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="highlight-foot">
              <Rainbow size={17} />
              <span>Every category adds colour to your reading life.</span>
            </div>
          </SlideFrame>
        )}

        {slide === 5 && (
          <SlideFrame
            key="summary"
            eyebrow="05 / THAT'S YOUR BOOKSHELF"
            className="summary-slide"
          >
            <div className="summary-stamp">
              THE 2026
              <br />
              COLLECTION
              <br />
              EDITION
            </div>
            <p className="overline">YOUR READING, IN A NUTSHELL</p>
            <h1 className="summary-title">
              A collector
              <br />
              of <em>worlds.</em>
            </h1>
            <p className="summary-description">
              You have {stats.totalBooks} books on your shelf, {stats.readBooks}{" "}
              already read, and authors from {stats.uniqueCountries}{" "}
              {stats.uniqueCountries === 1 ? "country" : "countries"}{" "}
              represented in your collection.
            </p>
            <div className="summary-numbers">
              <div>
                <strong>{stats.totalBooks}</strong>
                <span>BOOKS</span>
              </div>
              <div>
                <strong>{stats.uniqueAuthors}</strong>
                <span>AUTHORS</span>
              </div>
              <div>
                <strong>{stats.uniqueCountries}</strong>
                <span>COUNTRIES</span>
              </div>
            </div>
            <button className="primary-button" onClick={() => window.print()}>
              Save this summary <ArrowDown size={17} />
            </button>
            <p className="micro-copy">
              BOOKS WRAPPED · A PERSONAL COLLECTION RETROSPECTIVE
            </p>
          </SlideFrame>
        )}
      </AnimatePresence>
    </AppShell>
  );
}

export default App;
