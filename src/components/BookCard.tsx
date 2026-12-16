import { useRef, type PointerEvent } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Check, Eye, ShoppingBag, Star } from "lucide-react";
import type { Book, BookBadge } from "../types/book";
import { discountPercent, formatToman, salePrice } from "../utils/formatPrice";

const badgeClass: Record<BookBadge, string> = {
  پرفروش: "bg-amber-300 text-slate-950",
  "پیشنهاد ویژه": "bg-rose-400 text-white",
  جدید: "bg-emerald-300 text-slate-950",
};

interface BookModelProps {
  src: string;
  alt: string;
  className?: string;
  interactive?: boolean;
}

export function BookModel({ src, alt, className = "", interactive = true }: BookModelProps) {
  const ref = useRef<HTMLDivElement>(null);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [14, -8]), {
    stiffness: 220,
    damping: 18,
    mass: 0.55,
  });
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [28, 10]), {
    stiffness: 220,
    damping: 18,
    mass: 0.55,
  });
  const glossX = useTransform(px, [-0.5, 0.5], [12, 88]);
  const glossY = useTransform(py, [-0.5, 0.5], [8, 78]);
  const gloss = useMotionTemplate`radial-gradient(90% 70% at ${glossX}% ${glossY}%, rgba(255,255,255,0.55), rgba(255,255,255,0.08) 34%, transparent 58%)`;

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!interactive || event.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width - 0.5);
    py.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <div
      ref={ref}
      className={`perspective-1000 relative ${className}`}
      onPointerMove={onPointerMove}
      onPointerLeave={() => {
        px.set(0);
        py.set(0);
      }}
    >
      <div className="pointer-events-none absolute -bottom-2 left-1/2 h-3 w-[72%] -translate-x-1/2 rounded-full bg-black/55 blur-md" />
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative h-full w-full"
      >
        <div
          className="absolute inset-y-[7%] right-[18%] left-[6%] rounded-[4px] bg-[#cbbba4]"
          style={{ transform: "translateZ(-18px)" }}
        />
        <div
          className="absolute inset-y-[5%] right-[14%] left-[3%] rounded-[4px]"
          style={{
            transform: "translateZ(-8px)",
            backgroundImage:
              "repeating-linear-gradient(#f6f0e4 0 2px, #e5d8c4 2px 3px)",
            boxShadow: "inset -8px 0 10px rgba(80, 52, 24, 0.12)",
          }}
        />
        <div
          className="absolute inset-y-[2%] right-0 w-[11%] rounded-r-[4px]"
          style={{
            transformOrigin: "right center",
            transform: "rotateY(78deg) translateZ(2px)",
            background:
              "linear-gradient(90deg, #1a120e 0%, #8d6842 38%, #f0d7ae 48%, #5c4030 62%, #241810 100%)",
            boxShadow: "inset 0 0 8px rgba(0,0,0,0.35)",
          }}
        />
        <div
          className="absolute inset-0 overflow-hidden rounded-[7px] rounded-r-[3px]"
          style={{
            transform: "translateZ(18px)",
            boxShadow:
              "0 16px 28px rgba(0,0,0,0.42), 0 2px 0 rgba(255,255,255,0.28) inset, 0 0 0 1px rgba(255,255,255,0.14)",
          }}
        >
          <img src={src} alt={alt} className="h-full w-full object-cover" draggable={false} />
          <div className="absolute inset-y-0 right-0 w-[16%] bg-gradient-to-l from-black/55 via-black/15 to-transparent" />
          <motion.div className="absolute inset-0 mix-blend-soft-light" style={{ background: gloss }} />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/35 via-transparent to-transparent" />
        </div>
      </motion.div>
    </div>
  );
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1" aria-label={`امتیاز ${rating} از ۵`}>
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }, (_, index) => {
          const amount = Math.min(Math.max(rating - index, 0), 1);
          return (
            <span key={index} className="relative h-3.5 w-3.5">
              <Star className="h-3.5 w-3.5 text-white/25" />
              <span className="absolute inset-y-0 right-0 overflow-hidden" style={{ width: `${amount * 100}%` }}>
                <Star className="absolute right-0 h-3.5 w-3.5 text-amber-300" fill="currentColor" />
              </span>
            </span>
          );
        })}
      </div>
      <span className="text-[11px] font-medium text-amber-100/80">
        {rating.toLocaleString("fa-IR")}
      </span>
    </div>
  );
}

interface BookCardProps {
  book: Book;
  added: boolean;
  onToggle: (id: string) => void;
  onDetails: (book: Book) => void;
}

export default function BookCard({ book, added, onToggle, onDetails }: BookCardProps) {
  const percent = discountPercent(book);

  return (
    <article className="flex h-full min-w-0 flex-col overflow-hidden rounded-2xl border border-white/15 bg-slate-950/85 shadow-[0_20px_50px_rgba(0,0,0,0.28)] backdrop-blur-md">
      <div className="relative px-4 pb-1 pt-4">
        {book.badge && (
          <span
            className={`absolute top-3 right-3 z-10 rounded-full px-2 py-0.5 text-[10px] font-bold shadow ${badgeClass[book.badge]}`}
          >
            {book.badge}
          </span>
        )}
        {percent != null && (
          <span className="absolute top-3 left-3 z-10 rounded-full bg-rose-500 px-2 py-0.5 text-[10px] font-bold text-white shadow">
            {percent.toLocaleString("fa-IR")}٪
          </span>
        )}
        <BookModel src={book.coverImage} alt={book.title} className="mx-auto h-48 w-32 sm:h-56 sm:w-36" />
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-4 pt-2">
        <p className="text-[11px] font-medium text-amber-200/80">{book.category}</p>
        <h3 className="mt-0.5 line-clamp-2 text-base font-extrabold leading-6 text-stone-50">
          {book.title}
        </h3>
        <p className="mt-0.5 truncate text-sm text-stone-300">{book.author}</p>
        <div className="mt-2">
          <StarRating rating={book.rating} />
        </div>
        <div className="mt-2 flex flex-wrap items-baseline gap-2">
          <span className="text-sm font-extrabold text-amber-200">{formatToman(salePrice(book))}</span>
          {book.discountPrice != null && (
            <span className="text-xs text-white/40 line-through">{formatToman(book.price)}</span>
          )}
        </div>

        <div className="mt-auto flex gap-2 pt-3">
          <button
            type="button"
            onClick={() => onDetails(book)}
            className="inline-flex h-9 flex-1 items-center justify-center gap-1 rounded-xl border border-white/15 bg-white/5 text-xs font-bold text-stone-100 transition hover:border-amber-200/40 hover:bg-white/10"
          >
            <Eye className="h-3.5 w-3.5" />
            جزئیات
          </button>
          <button
            type="button"
            onClick={() => onToggle(book.id)}
            aria-pressed={added}
            className={`inline-flex h-9 flex-1 items-center justify-center gap-1 rounded-xl text-xs font-extrabold transition ${
              added
                ? "bg-emerald-400/90 text-slate-950 shadow-[0_0_18px_rgba(52,211,153,0.35)]"
                : "bg-gradient-to-l from-amber-200 to-amber-400 text-slate-950 shadow-[0_0_18px_rgba(251,191,36,0.28)] hover:shadow-[0_0_26px_rgba(251,191,36,0.5)]"
            }`}
          >
            {added ? <Check className="h-3.5 w-3.5" /> : <ShoppingBag className="h-3.5 w-3.5" />}
            {added ? "در سبد" : "افزودن"}
          </button>
        </div>
      </div>
    </article>
  );
}

export function StarRatingRow({ rating }: { rating: number }) {
  return <StarRating rating={rating} />;
}
