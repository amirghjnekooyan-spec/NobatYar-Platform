export interface Specialty {
  id: number;
  name: string;
  doctors: string;
  image: string;
}

export interface Doctor {
  id: number;
  name: string;
  specialty: string;
  experience: number;
  rating: number;
  reviews: number;
  fee: number;
  available: boolean;
  image: string;
}

export interface Testimonial {
  id: number;
  name: string;
  city: string;
  rating: number;
  text: string;
  image: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const specialties: Specialty[] = [
  {
    id: 1,
    name: 'قلب و عروق',
    doctors: 'بیش از ۱۲۰ پزشک',
    image: '/images/specialty-cardiology.jpg',
  },
  {
    id: 2,
    name: 'پوست و مو',
    doctors: 'بیش از ۹۵ پزشک',
    image: '/images/specialty-dermatology.jpg',
  },
  {
    id: 3,
    name: 'مغز و اعصاب',
    doctors: 'بیش از ۶۰ پزشک',
    image: '/images/specialty-neurology.jpg',
  },
  {
    id: 4,
    name: 'ارتوپدی',
    doctors: 'بیش از ۸۰ پزشک',
    image: '/images/specialty-orthopedics.jpg',
  },
  {
    id: 5,
    name: 'زنان و زایمان',
    doctors: 'بیش از ۱۱۰ پزشک',
    image: '/images/specialty-obgyn.jpg',
  },
  {
    id: 6,
    name: 'کودکان',
    doctors: 'بیش از ۹۰ پزشک',
    image: '/images/specialty-pediatrics.jpg',
  },
  {
    id: 7,
    name: 'روانشناسی',
    doctors: 'بیش از ۱۵۰ پزشک',
    image: '/images/specialty-psychology.jpg',
  },
  {
    id: 8,
    name: 'دندانپزشکی',
    doctors: 'بیش از ۷۵ پزشک',
    image: '/images/specialty-dental.jpg',
  },
];

export const doctors: Doctor[] = [
  {
    id: 1,
    name: 'دکتر سارا محمدی',
    specialty: 'متخصص قلب و عروق',
    experience: 14,
    rating: 4.9,
    reviews: 324,
    fee: 450000,
    available: true,
    image: '/images/doctor-1.jpg',
  },
  {
    id: 2,
    name: 'دکتر امیر کریمی',
    specialty: 'متخصص مغز و اعصاب',
    experience: 18,
    rating: 4.8,
    reviews: 287,
    fee: 620000,
    available: true,
    image: '/images/doctor-2.jpg',
  },
  {
    id: 3,
    name: 'دکتر مریم احمدی',
    specialty: 'متخصص پوست و مو',
    experience: 11,
    rating: 4.9,
    reviews: 412,
    fee: 380000,
    available: false,
    image: '/images/doctor-3.jpg',
  },
  {
    id: 4,
    name: 'دکتر علی رضایی',
    specialty: 'ارتوپد و جراح استخوان',
    experience: 16,
    rating: 4.7,
    reviews: 198,
    fee: 540000,
    available: true,
    image: '/images/doctor-4.jpg',
  },
  {
    id: 5,
    name: 'دکتر نگار حسینی',
    specialty: 'متخصص زنان و زایمان',
    experience: 12,
    rating: 4.8,
    reviews: 356,
    fee: 480000,
    available: true,
    image: '/images/doctor-5.jpg',
  },
  {
    id: 6,
    name: 'دکتر رضا توکلی',
    specialty: 'روانشناس بالینی',
    experience: 9,
    rating: 4.9,
    reviews: 275,
    fee: 320000,
    available: false,
    image: '/images/doctor-6.jpg',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'فاطمه کاظمی',
    city: 'تهران',
    rating: 5,
    text: 'وقت زیادی بود که برای پیگیری مشکل قلبی‌ام فرصت مراجعه حضوری نداشتم. با نوبت‌یار در کمتر از ده دقیقه وقت ویدیویی گرفتم و پزشک خیلی صبور و دقیق راهنماییم کرد.',
    image: '/images/testimonial-1.jpg',
  },
  {
    id: 2,
    name: 'محمد شریفی',
    city: 'اصفهان',
    rating: 5,
    text: 'برای پسر کوچکم نوبت دکتر کودکان گرفتیم؛ بدون معطلی و بدون رفت‌وآمد. نسخه دیجیتال هم همان لحظه در پروفایلمان ثبت شد. تجربه‌ای واقعاً حرفه‌ای بود.',
    image: '/images/testimonial-2.jpg',
  },
  {
    id: 3,
    name: 'الهام رستمی',
    city: 'شیراز',
    rating: 4,
    text: 'مشاوره متنی با متخصص پوست برایم بسیار مفید بود؛ عکس‌های پوستم را فرستادم و پاسخ کامل با توضیح داروها دریافت کردم. هزینه هم بسیار منصفانه بود.',
    image: '/images/testimonial-3.jpg',
  },
];

export const faqs: FaqItem[] = [
  {
    question: 'مشاوره آنلاین چگونه انجام می‌شود؟',
    answer:
      'پس از رزرو نوبت، لینک اتاق گفتگو برای شما پیامک می‌شود. در زمان مقرر کافی است روی لینک کلیک کنید تا گفتگوی تصویری یا متنی شما با پزشک آغاز شود؛ نیازی به نصب نرم‌افزار اضافی نیست.',
  },
  {
    question: 'چگونه نوبت مورد نظر خود را رزرو کنم؟',
    answer:
      'کافی است نام پزشک، تخصص یا علامت خود را در نوار جستجو وارد کنید، از میان نتایج پزشک مناسب را انتخاب کرده و یکی از زمان‌های خالی را رزرو نمایید. پرداخت به‌صورت آنلاین انجام می‌شود.',
  },
  {
    question: 'آیا پرداخت‌ها امن هستند؟',
    answer:
      'بله. تمام پرداخت‌ها از طریق درگاه رسمی بانکی و با پروتکل امن انجام می‌شود. در صورتی که مشاوره انجام نشود، مبلغ پرداختی به‌طور کامل تا ۷۲ ساعت بعد به حسابتان بازگردانده می‌شود.',
  },
  {
    question: 'آیا پزشکان همیشه در دسترس هستند؟',
    answer:
      'پزشکان نوبت‌یار در روزهای هفته ساعت‌های مشخصی را برای مشاوره آنلاین کنار می‌گذارند. وضعیت آنی بودن هر پزشک روی کارت او نمایش داده می‌شود و می‌توانید نخستین زمان آزاد را رزرو کنید.',
  },
  {
    question: 'نسخه دیجیتال چگونه دریافت می‌شود؟',
    answer:
      'پس از پایان مشاوره، پزشک در صورت لزوم نسخه دیجیتال صادر می‌کند که در پنل شما قابل مشاهده و دانلود است و در داروخانه‌های طرف قرارداد قابل ارائه می‌باشد.',
  },
  {
    question: 'آیا اطلاعات پزشکی من محرمانه باقی می‌ماند؟',
    answer:
      'بله. تمام گفتگوها و پرونده پزشکی شما با رمزنگاری پیشرفته محافظت می‌شود و تنها شما و پزشک معالج به آن دسترسی دارید. اطلاعات شما هرگز در اختیار اشخاص ثالث قرار نمی‌گیرد.',
  },
];

export const stats = [
  { id: 1, value: 1250, suffix: '+', label: 'پزشک متخصص' },
  { id: 2, value: 32, suffix: '', label: 'تخصص پزشکی' },
  { id: 3, value: 48000, suffix: '+', label: 'مشاوره موفق' },
  { id: 4, value: 98, suffix: '٪', label: 'رضایت بیماران' },
];

export const formatToman = (amount: number) =>
  amount.toLocaleString('fa-IR') + ' تومان';

export const toFa = (n: number | string) =>
  String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
