import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { Book } from "../types/book";
import { formatToman, salePrice } from "../utils/formatPrice";

interface CartDrawerProps {
  open: boolean;
  books: Book[];
  onClose: () => void;
  onToggle: (id: string) => void;
  onCheckout: () => void;
}

export default function CartDrawer({ open, books, onClose, onToggle, onCheckout }: CartDrawerProps) {
  const total = books.reduce((sum, book) => sum + salePrice(book), 0);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50">
          <motion.button
            type="button"
            aria-label="بستن سبد خرید"
            className="absolute inset-0 bg-slate-950/70 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="سبد خرید"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="absolute inset-y-0 left-0 flex w-[min(100%,22.5rem)] flex-col border-r border-white/10 bg-slate-950/85 shadow-2xl backdrop-blur-md"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
              <h2 className="text-base font-extrabold">سبد خرید</h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="بستن"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/15 hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {books.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-white/15 px-4 py-10 text-center text-sm text-stone-300">
                  هنوز کتابی به سبد اضافه نشده.
                </p>
              ) : (
                books.map((book) => (
                  <div key={book.id} className="flex gap-3 rounded-2xl border border-white/10 bg-white/5 p-2.5">
                    <img
                      src={book.coverImage}
                      alt=""
                      className="h-16 w-12 rounded-md object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold">{book.title}</p>
                      <p className="truncate text-xs text-stone-400">{book.author}</p>
                      <p className="mt-1 text-xs font-bold text-amber-200">{formatToman(salePrice(book))}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggle(book.id)}
                      className="self-start text-xs font-bold text-rose-300"
                    >
                      حذف
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="border-t border-white/10 px-4 py-4">
              <div className="mb-3 flex items-center justify-between text-sm">
                <span className="text-stone-300">جمع</span>
                <span className="font-extrabold text-amber-200">{formatToman(total)}</span>
              </div>
              <button
                type="button"
                disabled={books.length === 0}
                onClick={onCheckout}
                className="h-11 w-full rounded-2xl bg-gradient-to-l from-amber-200 to-amber-400 text-sm font-extrabold text-slate-950 disabled:cursor-not-allowed disabled:opacity-40"
              >
                ادامه خرید
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
