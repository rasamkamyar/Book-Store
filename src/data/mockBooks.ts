import type { Book } from "../types/book";
import cover1 from "../assets/1.png";
import cover2 from "../assets/2.png";
import cover3 from "../assets/3.png";
import cover4 from "../assets/4.png";
import cover5 from "../assets/5.png";
import cover6 from "../assets/6.png";
import cover7 from "../assets/7.png";
import cover8 from "../assets/8.png";
import cover9 from "../assets/9.png";
import cover10 from "../assets/10.png";

export const mockBooks: Book[] = [
  {
    id: "001",
    title: "همه چیز فرو می‌پاشد",
    author: "چینوا آچبه",
    price: 320000,
    discountPrice: 248000,
    rating: 4.8,
    coverImage: cover1,
    category: "رمان",
    badge: "پرفروش",
    description:
      "روایت فروپاشی یک قبیله وقتی جهان کهنه با جهان تازه روبه‌رو می‌شود.",
  },
  {
    id: "002",
    title: "قصه‌های پریان",
    author: "هانس کریستین آندرسن",
    price: 290000,
    discountPrice: 219000,
    rating: 4.6,
    coverImage: cover2,
    category: "قصه",
    badge: "پیشنهاد ویژه",
    description:
      "مجموعه‌ای از قصه‌های جاودان آندرسن، برای شب‌هایی که چراغ مطالعه روشن است.",
  },
  {
    id: "003",
    title: "کمدی الهی",
    author: "دانته آلیگیری",
    price: 410000,
    discountPrice: 349000,
    rating: 4.9,
    coverImage: cover3,
    category: "کلاسیک",
    badge: "پرفروش",
    description: "سفر دانته از ظلمت تا نور؛ یکی از ستون‌های ادبیات جهان.",
  },
  {
    id: "004",
    title: "حماسه گیلگمش",
    author: "موریین گالری کواچ",
    price: 275000,
    discountPrice: null,
    rating: 4.7,
    coverImage: cover4,
    category: "حماسه",
    badge: null,
    description: "کهن‌ترین حماسه بشر، درباره دوستی، مرگ و جست‌وجوی نامیرایی.",
  },
  {
    id: "005",
    title: "کتاب ایوب",
    author: "گراهام ریکاردو",
    price: 198000,
    discountPrice: 159000,
    rating: 4.4,
    coverImage: cover5,
    category: "کلاسیک",
    badge: null,
    description: "پرسش رنج و ایمان، در زبانی که بعد از قرن‌ها هنوز تازه است.",
  },
  {
    id: "006",
    title: "هزار و یک شب",
    author: "حنان الشیخ",
    price: 360000,
    discountPrice: 289000,
    rating: 4.9,
    coverImage: cover6,
    category: "قصه",
    badge: "پیشنهاد ویژه",
    description: "شهرزاد و هزار روایتی که شب را کوتاه می‌کنند.",
  },
  {
    id: "007",
    title: "ساگای نیال",
    author: "رابرت کوک",
    price: 310000,
    discountPrice: null,
    rating: 4.3,
    coverImage: cover7,
    category: "حماسه",
    badge: "جدید",
    description: "حماسه‌ای ایسلندی از وفاداری، انتقام و سرنوشت.",
  },
  {
    id: "008",
    title: "غرور و تعصب",
    author: "جین آستن",
    price: 240000,
    discountPrice: 189000,
    rating: 4.8,
    coverImage: cover8,
    category: "رمان",
    badge: "پرفروش",
    description: "طنز جین آستن درباره غرور، پیش‌داوری و عشقی که دیر فهمیده می‌شود.",
  },
  {
    id: "009",
    title: "بابا گوریو",
    author: "اونوره دو بالزاک",
    price: 335000,
    discountPrice: null,
    rating: 4.5,
    coverImage: cover9,
    category: "رمان",
    badge: null,
    description: "پاریس بالزاک؛ داستان پدری که همه‌چیزش را برای دخترانش می‌دهد.",
  },
  {
    id: "010",
    title: "مالوی، مالون می‌میرد",
    author: "ساموئل بکت",
    price: 265000,
    discountPrice: 210000,
    rating: 4.2,
    coverImage: cover10,
    category: "کلاسیک",
    badge: "جدید",
    description: "دو رمان بکت در یک مجلد؛ زبانی برهنه درباره انتظار و فروپاشی.",
  },
];

export const bookCategories = ["همه", ...new Set(mockBooks.map((book) => book.category))];
