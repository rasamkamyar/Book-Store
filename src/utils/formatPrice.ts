import type { Book } from "../types/book";

const toman = new Intl.NumberFormat("fa-IR");

export function formatToman(value: number): string {
  return `${toman.format(value)} تومان`;
}

export function salePrice(book: Book): number {
  return book.discountPrice ?? book.price;
}

export function discountPercent(book: Book): number | null {
  if (book.discountPrice == null || book.discountPrice >= book.price) return null;
  return Math.round((1 - book.discountPrice / book.price) * 100);
}
