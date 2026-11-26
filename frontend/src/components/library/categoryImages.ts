import articles from "@/assets/library-articles.jpg";
import books from "@/assets/library-books.jpg";
import databases from "@/assets/library-databases.jpg";
import pastOlympiads from "@/assets/library-past-olympiads.jpg";
import type { LibraryCategoryId } from "@/data/library";

export const categoryImages: Record<LibraryCategoryId, string> = {
  books,
  "past-olympiads": pastOlympiads,
  articles,
  databases,
};
