import { motion } from "framer-motion";
import { BookOpen, ShoppingBag, Sparkles } from "lucide-react";
import background from "../assets/background.png";
import { mockBooks } from "../data/mockBooks";
import { BookModel } from "./BookCard";

interface HeroProps {
  cartCount: number;
  onOpenCart: () => void;
}

const float = {
  y: [0, -10, 0],
};

const featured = [mockBooks[2], mockBooks[0], mockBooks[7]];

export default function Hero({ cartCount, onOpenCart }: HeroProps) {
  const scrollToBooks = () => {
    document.getElementById("bestsellers")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="relative">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <img
          src={background}
          alt=""
          className="h-full w-full object-cover object-[center_30%]"
        />
        <div className="absolute inset-0 bg-slate-950/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/50 via-slate-950/20 to-slate-950" />
        <div className="absolute -top-16 right-[-8%] h-72 w-72 rounded-full bg-amber-400/25 blur-3xl" />
        <div className="absolute top-1/3 left-[-12%] h-80 w-80 rounded-full bg-orange-700/25 blur-3xl" />
        <div className="absolute bottom-10 right-1/4 h-56 w-56 rounded-full bg-amber-100/10 blur-3xl" />
      </div>

      <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-2xl border border-white/15 bg-slate-950/70 px-3 py-2.5 shadow-[0_10px_40px_rgba(0,0,0,0.28)] backdrop-blur-md sm:px-5">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-amber-200 to-amber-500 text-slate-950 shadow-[0_0_18px_rgba(251,191,36,0.45)]">
              <BookOpen className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-extrabold text-stone-50 sm:text-base">کتاب‌سرای شب</p>
              <p className="truncate text-[11px] text-amber-100/70">کلاسیک‌های جهان، زیر نور چراغ</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenCart}
            aria-label="سبد خرید"
            className="relative inline-flex h-10 items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 text-xs font-bold text-stone-100 transition hover:border-amber-200/50 hover:bg-white/10"
          >
            <ShoppingBag className="h-4 w-4 text-amber-200" />
            <span className="hidden min-[380px]:inline">سبد خرید</span>
            {cartCount > 0 && (
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-amber-300 px-1 text-[11px] font-extrabold text-slate-950">
                {cartCount.toLocaleString("fa-IR")}
              </span>
            )}
          </button>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 pb-6 pt-8 sm:px-6 sm:pt-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:pb-16">
        <div className="min-w-0 rounded-3xl border border-white/15 bg-slate-950/80 p-5 shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur-md sm:p-8">
          <motion.div
            animate={float}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <p className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-amber-200/30 bg-amber-300/10 px-3 py-1 text-[11px] font-bold text-amber-100">
              <Sparkles className="h-3.5 w-3.5" />
              مجموعه برگزیده ادبیات جهان
            </p>
            <h1 className="mt-4 text-[1.85rem] font-black leading-[1.25] text-stone-50 min-[400px]:text-4xl sm:text-5xl lg:text-6xl">
              هر ورق،
              <span className="mt-1 block bg-gradient-to-l from-amber-100 via-amber-300 to-orange-300 bg-clip-text text-transparent">
                یک جهان روشن
              </span>
            </h1>
          </motion.div>
          <p className="mt-4 max-w-xl text-sm leading-7 text-stone-200/90 sm:text-base">
            از حماسه گیلگمش تا غرور و تعصب؛ کتاب‌هایی که ارزش دوباره خواندن دارند.
            قیمت شفاف به تومان، تخفیف روی پرفروش‌ها، و جلدی که دوست داری در دست بگیری.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <motion.button
              type="button"
              onClick={scrollToBooks}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-l from-amber-100 via-amber-300 to-orange-400 px-5 py-3 text-sm font-extrabold text-slate-950 shadow-[0_0_28px_rgba(251,191,36,0.5)]"
            >
              <span className="pointer-events-none absolute inset-y-0 -right-1/3 w-1/3 -skew-x-12 bg-white/70 blur-sm transition duration-700 group-hover:-translate-x-[280%]" />
              <Sparkles className="relative h-4 w-4" />
              <span className="relative">مشاهده پرفروش‌ترین‌ها</span>
            </motion.button>
          </div>

          <dl className="mt-6 grid grid-cols-3 gap-2 border-t border-white/10 pt-4">
            {[
              ["۱۰", "عنوان کلاسیک"],
              ["۴٫۸", "میانگین امتیاز"],
              ["سریع", "ارسال سراسری"],
            ].map(([value, label]) => (
              <div key={label} className="min-w-0 text-center">
                <dt className="text-sm font-extrabold text-amber-200 sm:text-base">{value}</dt>
                <dd className="text-[11px] leading-4 text-stone-300 sm:text-xs">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mx-auto w-full min-w-0 max-w-md overflow-hidden">
          <div className="flex h-[210px] items-end justify-center sm:h-[300px] lg:h-[360px]">
            {featured.map((book, index) => (
              <motion.div
                key={book.id}
                className={`relative ${
                  index === 1 ? "z-10 -mx-5 w-[42%] sm:-mx-8" : "z-0 w-[30%]"
                } ${index === 0 ? "translate-y-2" : ""} ${index === 2 ? "translate-y-3" : ""}`}
                animate={{ y: [0, index === 1 ? -10 : -6, 0] }}
                transition={{
                  duration: 4.8 + index,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: index * 0.35,
                }}
              >
                <BookModel
                  src={book.coverImage}
                  alt={book.title}
                  interactive={false}
                  className={
                    index === 1
                      ? "h-[180px] sm:h-[260px] lg:h-[320px]"
                      : "h-[145px] sm:h-[210px] lg:h-[250px]"
                  }
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
