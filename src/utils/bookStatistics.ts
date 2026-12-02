import type { Book, BookStatistics, TopAuthor, CountryStatistic } from "../types/book";

export function calculateBookStatistics(books: Book[]): BookStatistics {
  const readBooks = books.filter((book) => book.book_status?.trim().toLowerCase() === "read");
  const readingBooks = books.filter((book) => book.book_status?.trim().toLowerCase() === "reading");
  const unreadBooks = books.filter((book) => book.book_status?.trim().toLowerCase() === "unread");

  const authorMap = new Map<number, TopAuthor>();
  for (const book of books) {
    if (!book.author) continue;
    const existing = authorMap.get(book.author.id);
    const status = book.book_status?.trim().toLowerCase();
    if (existing) {
      existing.bookCount += 1;
      if (status === "read") existing.readCount += 1;
      else if (status === "reading") existing.readingCount += 1;
      else if (status === "unread") existing.unreadCount += 1;
    } else {
      authorMap.set(book.author.id, {
        id: book.author.id,
        name: book.author.name,
        country: book.author.country?.trim() || "Country not recorded",
        bookCount: 1,
        readCount: status === "read" ? 1 : 0,
        readingCount: status === "reading" ? 1 : 0,
        unreadCount: status === "unread" ? 1 : 0,
      });
    }
  }

  const topAuthors = [...authorMap.values()]
    .sort((a, b) =>
      b.bookCount - a.bookCount ||
      b.readCount - a.readCount ||
      b.readingCount - a.readingCount ||
      b.unreadCount - a.unreadCount ||
      a.name.localeCompare(b.name),
    )
    .slice(0, 5);

  const countryMap = new Map<string, { bookCount: number; authors: Set<number> }>();
  for (const book of books) {
    const country = book.author?.country?.trim();
    if (!country) continue;
    const key = country;
    const entry = countryMap.get(key) ?? { bookCount: 0, authors: new Set<number>() };
    entry.bookCount += 1;
    if (book.author) entry.authors.add(book.author.id);
    countryMap.set(key, entry);
  }

  const countryDistribution: CountryStatistic[] = [...countryMap.entries()]
    .map(([country, value]) => ({
      country,
      bookCount: value.bookCount,
      authorCount: value.authors.size,
    }))
    .sort((a, b) => b.bookCount - a.bookCount || a.country.localeCompare(b.country));

  const categoryMap = new Map<string, number>();
  for (const book of books) {
    const category = book.category?.trim() || "Uncategorised";
    categoryMap.set(category, (categoryMap.get(category) ?? 0) + 1);
  }
  const categoryDistribution = [...categoryMap.entries()]
    .map(([category, bookCount]) => ({ category, bookCount }))
    .sort((a, b) => b.bookCount - a.bookCount || a.category.localeCompare(b.category));

  return {
    totalBooks: books.length,
    readBooks: readBooks.length,
    readingBooks: readingBooks.length,
    unreadBooks: unreadBooks.length,
    readingPercentage: books.length ? Math.round((readBooks.length / books.length) * 100) : 0,
    uniqueAuthors: authorMap.size,
    uniqueCountries: countryDistribution.length,
    topAuthors,
    countryDistribution,
    categoryDistribution,
    books,
  };
}
