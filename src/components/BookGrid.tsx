import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { Book } from "../types/book";
import { bookCategories } from "../data/mockBooks";
import { formatToman, salePrice } from "../utils/formatPrice";
import BookCard, { BookModel, StarRatingRow } from "./BookCard";

interface BookGridProps {
  books: Book[];
  addedIds: string[];
  onToggle: (id: string) => void;
}

export default function BookGrid({ books, addedIds, onToggle }: BookGridProps) {
  const [category, setCategory] = useState("همه");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Book | null>(null);

  const visible = useMemo(() => {
    const needle = query.trim();
    return books.filter((book) => {
      const inCategory = category === "همه" || book.category === category;
      const inQuery =
        needle.length === 0 ||
        book.title.includes(needle) ||
        book.author.includes(needle) ||
        book.category.includes(needle);
      return inCategory && inQuery;
    });
  }, [books, category, query]);

  useEffect(() => {
    if (!selected) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <section id="bestsellers" className="relative mx-auto max-w-6xl scroll-mt-24 px-4 pb-16 pt-4 sm:px-6">
      <div className="min-w-0 overflow-hidden rounded-3xl border border-white/10 bg-slate-950/80 p-3 shadow-[0_30px_80px_rgba(0,0,0,0.28)] backdrop-blur-md sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold text-amber-200/80">ویترین فروشگاه</p>
            <h2 className="mt-1 text-2xl font-black text-stone-50 sm:text-3xl">پرفروش‌ترین‌ها</h2>
            <p className="mt-1 text-sm text-stone-300">
              {visible.length.toLocaleString("fa-IR")} عنوان، آماده برای قفسه این هفته
            </p>
          </div>
          <label className="block w-full sm:max-w-xs">
            <span className="sr-only">جستجوی کتاب</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="جستجو بر اساس عنوان یا نویسنده"
              className="h-11 w-full rounded-2xl border border-white/15 bg-white/5 px-4 text-sm text-stone-100 outline-none placeholder:text-stone-400 focus:border-amber-200/60"
            />
          </label>
        </div>

        <div className="mt-4 flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {bookCategories.map((item) => {
            const active = item === category;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  active
                    ? "bg-amber-300 text-slate-950 shadow-[0_0_18px_rgba(251,191,36,0.4)]"
                    : "border border-white/15 bg-white/5 text-stone-200 hover:bg-white/10"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        {visible.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {visible.map((book, index) => (
              <motion.div
                key={book.id}
                className="min-w-0"
                initial={{ opacity: 1, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "80px" }}
                transition={{ delay: Math.min(index * 0.04, 0.24), duration: 0.4 }}
              >
                <BookCard
                  book={book}
                  added={addedIds.includes(book.id)}
                  onToggle={onToggle}
                  onDetails={setSelected}
                />
              </motion.div>
            ))}
          </div>
        ) : (
          <p className="mt-8 rounded-2xl border border-dashed border-white/15 px-4 py-10 text-center text-sm text-stone-300">
            کتابی با این مشخصات پیدا نشد.
          </p>
        )}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-50 grid place-items-end overflow-y-auto bg-slate-950/70 p-3 backdrop-blur-md sm:place-items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="book-dialog-title"
              initial={{ y: 28, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
              className="grid w-full max-w-2xl gap-4 overflow-hidden rounded-3xl border border-white/15 bg-slate-950/90 p-4 shadow-2xl backdrop-blur-md sm:grid-cols-[minmax(0,180px)_minmax(0,1fr)] sm:p-6"
            >
              <BookModel src={selected.coverImage} alt="" className="mx-auto h-48 w-32 sm:h-56 sm:w-36" />
              <div className="min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold text-amber-200">{selected.category}</p>
                    <h3 id="book-dialog-title" className="mt-1 text-xl font-black text-stone-50">
                      {selected.title}
                    </h3>
                    <p className="mt-1 text-sm text-stone-300">{selected.author}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="بستن جزئیات"
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/15 text-stone-200 hover:bg-white/10"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-3">
                  <StarRatingRow rating={selected.rating} />
                </div>
                <p className="mt-3 text-sm leading-7 text-stone-200">{selected.description}</p>
                <p className="mt-3 text-lg font-extrabold text-amber-200">{formatToman(salePrice(selected))}</p>
                <button
                  type="button"
                  onClick={() => onToggle(selected.id)}
                  className="mt-4 inline-flex h-11 items-center justify-center rounded-2xl bg-gradient-to-l from-amber-200 to-amber-400 px-5 text-sm font-extrabold text-slate-950 shadow-[0_0_22px_rgba(251,191,36,0.35)]"
                >
                  {addedIds.includes(selected.id) ? "حذف از سبد" : "افزودن به سبد خرید"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
