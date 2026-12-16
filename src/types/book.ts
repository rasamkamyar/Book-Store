export const BOOK_BADGES = ["پرفروش", "پیشنهاد ویژه", "جدید"] as const;

export type BookBadge = (typeof BOOK_BADGES)[number];

export interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
  discountPrice: number | null;
  rating: number;
  coverImage: string;
  category: string;
  badge: BookBadge | null;
  description: string;
}
