export type Author = {
  id: number;
  name: string;
  country: string | null;
};

export type Book = {
  id: number;
  title: string;
  book_status: string | null;
  category: string | null;
  author_id: number | null;
  author: Author | null;
};

export type TopAuthor = {
  id: number;
  name: string;
  country: string;
  bookCount: number;
  readCount: number;
  readingCount: number;
  unreadCount: number;
};

export type CountryStatistic = {
  country: string;
  bookCount: number;
  authorCount: number;
};

export type BookStatistics = {
  totalBooks: number;
  readBooks: number;
  readingBooks: number;
  unreadBooks: number;
  readingPercentage: number;
  uniqueAuthors: number;
  uniqueCountries: number;
  topAuthors: TopAuthor[];
  countryDistribution: CountryStatistic[];
  categoryDistribution: { category: string; bookCount: number }[];
  books: Book[];
};
