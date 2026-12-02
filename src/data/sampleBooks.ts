import type { Book } from "../types/book";

const authors = [
  { id: 1, name: "Chimamanda Ngozi Adichie", country: "Nigeria" },
  { id: 2, name: "Franz Kafka", country: "Czech Republic" },
  { id: 3, name: "Toni Morrison", country: "USA" },
  { id: 4, name: "Jennifer Nansubuga Makumbi", country: "Uganda" },
  { id: 5, name: "Chinua Achebe", country: "Nigeria" },
  { id: 6, name: "Ngũgĩ wa Thiong'o", country: "Kenya" },
  { id: 7, name: "Abdulrazak Gurnah", country: "Tanzania" },
  { id: 8, name: "Zadie Smith", country: "United Kingdom" },
  { id: 9, name: "Ocean Vuong", country: "Vietnam" },
  { id: 10, name: "Elif Shafak", country: "Türkiye" },
  { id: 11, name: "Maaza Mengiste", country: "Ethiopia" },
  { id: 12, name: "Yaa Gyasi", country: "Ghana" },
];

const rows: Array<[string, string, number]> = [
  ["Americanah", "read", 1],
  ["Half of a Yellow Sun", "read", 1],
  ["Purple Hibiscus", "unread", 1],
  ["The Thing Around Your Neck", "read", 1],
  ["Dream Count", "unread", 1],
  ["The Metamorphosis", "read", 2],
  ["The Trial", "unread", 2],
  ["The Bluest Eye", "read", 3],
  ["Beloved", "read", 3],
  ["Kintu", "read", 4],
  ["A Girl Is a Body of Water", "unread", 4],
  ["Things Fall Apart", "read", 5],
  ["No Longer at Ease", "unread", 5],
  ["A Grain of Wheat", "read", 6],
  ["The Wizard of the Crow", "unread", 6],
  ["Afterlives", "read", 7],
  ["The Shadow King", "read", 11],
  ["White Teeth", "unread", 8],
  ["On Earth We're Briefly Gorgeous", "read", 9],
  ["The Island of Missing Trees", "unread", 10],
  ["Homegoing", "read", 12],
  ["Transcendent Kingdom", "unread", 12],
];

export const sampleBooks: Book[] = rows.map(([title, book_status, authorId], index) => {
  const author = authors.find((item) => item.id === authorId)!;
  const categoryByIndex = [
    "Fiction", "Historical Fiction", "Memoir", "Fiction",
    "Fiction", "Philosophy", "Fiction", "Fiction",
  ];
  return {
    id: index + 1,
    title,
    book_status,
    category: categoryByIndex[index % categoryByIndex.length],
    author_id: author.id,
    author,
  };
});
