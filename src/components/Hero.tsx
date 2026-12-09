import { Search, CalendarCheck, Users, Star, ShieldCheck, ArrowLeft } from 'lucide-react';
import SafeImage from '@/components/SafeImage';
import { specialties } from '@/data';

const popularSearches = specialties.slice(0, 4).map((s) => s.name);

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 right-1/2 h-[560px] w-[560px] translate-x-1/2 rounded-full bg-accent-200/40 blur-3xl" />
        <div className="absolute top-40 -left-40 h-[420px] w-[420px] rounded-full bg-primary-200/50 blur-3xl" />
      </div>

      <div className="container-narrow grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
        <div className="animate-fade-up text-center lg:text-right">
          <span className="inline-flex items-center gap-2 rounded-full border border-accent-300/60 bg-white/80 px-4 py-1.5 text-sm font-semibold text-accent-700 shadow-soft">
            <ShieldCheck className="h-4 w-4" />
            پلتفرم معتبر مشاوره پزشکی آنلاین
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.35] tracking-tight text-primary-900 sm:text-5xl lg:text-6xl lg:leading-[1.3]">
            سلامتی شما،
            <br />
            <span className="bg-gradient-to-l from-accent-500 to-primary-600 bg-clip-text text-transparent">
              در دسترس‌تر از همیشه
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-slate-500 sm:text-lg lg:mx-0">
            بهترین پزشکان را پیدا کنید و از هر کجا، مشاوره پزشکی آنلاین دریافت کنید.
          </p>

          <div className="mx-auto mt-8 max-w-xl lg:mx-0">
            <div className="flex items-center gap-2 rounded-2xl bg-white p-2 shadow-lift">
              <div className="flex flex-1 items-center gap-3 px-3">
                <Search className="h-5 w-5 shrink-0 text-primary-500" />
                <input
                  type="text"
                  placeholder="نام پزشک، تخصص یا بیماری را جستجو کنید…"
                  className="w-full bg-transparent py-2.5 text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none"
                />
              </div>
              <button className="shrink-0 rounded-xl bg-primary-600 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-primary-700">
                جستجو
              </button>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500 lg:justify-start">
              <span className="font-semibold text-slate-600">جستجوی پرطرفدار:</span>
              {popularSearches.map((term) => (
                <span
                  key={term}
                  className="cursor-pointer rounded-full bg-white px-3 py-1 font-medium shadow-soft transition-colors hover:bg-primary-100 hover:text-primary-700"
                >
                  {term}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
            <a
              href="#doctors"
              className="group flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-l from-primary-600 to-primary-700 px-8 py-4 text-base font-bold text-white shadow-lift transition-all hover:-translate-y-0.5 sm:w-auto"
            >
              <CalendarCheck className="h-5 w-5" />
              رزرو نوبت
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            </a>
            <a
              href="#doctors"
              className="flex w-full items-center justify-center gap-2 rounded-2xl border-2 border-primary-200 bg-white px-8 py-4 text-base font-bold text-primary-700 transition-all hover:border-primary-400 hover:bg-primary-50 sm:w-auto"
            >
              <Users className="h-5 w-5" />
              مشاهده پزشکان
            </a>
          </div>
        </div>

        <div className="relative animate-fade-up" style={{ animationDelay: '150ms' }}>
          <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-bl from-accent-300/40 via-transparent to-primary-300/40 blur-2xl" />
          <SafeImage
            src="/images/hero.jpg"
            alt="پزشک در حال مشاوره آنلاین با لپ‌تاپ"
            loading="eager"
            className="relative aspect-[4/3] w-full rounded-[2rem] object-cover shadow-lift"
          />
          <div className="absolute -bottom-6 right-4 flex items-center gap-3 rounded-2xl bg-white/95 px-5 py-4 shadow-lift backdrop-blur sm:right-8 animate-float-slow">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-100 text-accent-600">
              <Users className="h-6 w-6" />
            </span>
            <div>
              <p className="text-sm font-extrabold text-primary-900">+۱۲۵۰ پزشک متخصص</p>
              <p className="text-xs text-slate-500">آماده مشاوره در تمام ساعات</p>
            </div>
          </div>
          <div className="absolute -top-4 left-2 flex items-center gap-3 rounded-2xl bg-white/95 px-5 py-3.5 shadow-lift backdrop-blur sm:left-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-500">
              <Star className="h-5 w-5 fill-current" />
            </span>
            <div>
              <p className="text-sm font-extrabold text-primary-900">۴.۹ از ۵</p>
              <p className="text-xs text-slate-500">میانگین رضایت بیماران</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
