import { useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import Hero from "./components/Hero";
import BookGrid from "./components/BookGrid";
import CartDrawer from "./components/CartDrawer";
import { mockBooks } from "./data/mockBooks";

export default function App() {
  const [addedIds, setAddedIds] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState("");
  const toastTimer = useRef<number | null>(null);

  const addedBooks = mockBooks.filter((book) => addedIds.includes(book.id));

  const showToast = (message: string) => {
    setToast(message);
    if (toastTimer.current != null) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 2200);
  };

  const handleToggle = (id: string) => {
    const book = mockBooks.find((item) => item.id === id);
    if (!book) return;
    const exists = addedIds.includes(id);
    setAddedIds((prev) => (exists ? prev.filter((item) => item !== id) : [...prev, id]));
    showToast(exists ? `«${book.title}» از سبد حذف شد` : `«${book.title}» به سبد اضافه شد`);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen text-stone-100">
        <Hero cartCount={addedIds.length} onOpenCart={() => setCartOpen(true)} />
        <BookGrid books={mockBooks} addedIds={addedIds} onToggle={handleToggle} />
        <footer className="mx-auto max-w-6xl px-4 pb-8 sm:px-6">
          <div className="rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-4 text-center text-xs leading-6 text-stone-300 backdrop-blur-md">
            کتاب‌سرای شب · کلاسیک‌های جهان با قیمت تومان
          </div>
        </footer>
        <CartDrawer
          open={cartOpen}
          books={addedBooks}
          onClose={() => setCartOpen(false)}
          onToggle={handleToggle}
          onCheckout={() => {
            if (addedIds.length === 0) return;
            setAddedIds([]);
            setCartOpen(false);
            showToast("سفارش شما ثبت شد");
          }}
        />
        {toast && (
          <div
            role="status"
            className="fixed bottom-4 left-1/2 z-[60] max-w-[90vw] -translate-x-1/2 rounded-full border border-white/15 bg-slate-950/80 px-4 py-2 text-center text-sm font-medium text-stone-50 shadow-lg backdrop-blur-md"
          >
            {toast}
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
