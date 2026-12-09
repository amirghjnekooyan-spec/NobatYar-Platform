import { UserRoundSearch, CalendarClock, Video, ArrowLeft } from 'lucide-react';
import { toFa } from '@/data';

const steps = [
  {
    icon: UserRoundSearch,
    title: 'انتخاب پزشک',
    description: 'بر اساس تخصص، بیماری یا امتیاز، پزشک مناسب خود را از میان صدها متخصص برجسته انتخاب کنید.',
  },
  {
    icon: CalendarClock,
    title: 'رزرو زمان ویزیت',
    description: 'از میان زمان‌های خالی پزشک، ساعت دلخواه خود را انتخاب کرده و نوبت خود را آنلاین قطعی کنید.',
  },
  {
    icon: Video,
    title: 'شروع مشاوره آنلاین',
    description: 'در زمان مقرر، از خانه یا محل کار با یک کلیک وارد اتاق گفتگوی تصویری یا متنی شوید.',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-16 lg:py-24">
      <div className="container-narrow">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-accent-600">روش استفاده</span>
          <h2 className="section-title mt-2">تنها در ۳ گام تا پزشک شما</h2>
          <p className="section-subtitle">
            فرایند رزرو و مشاوره در نوبت‌یار ساده و سریع است؛ بدون معطلی و بدون رفت‌وآمد.
          </p>
        </div>

        <div className="relative mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          <div className="absolute right-[16%] left-[16%] top-12 hidden border-t-2 border-dashed border-primary-200 md:block" />
          {steps.map((step, i) => (
            <div key={step.title} className="relative flex flex-col items-center text-center">
              <div className="relative">
                <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-primary-600 to-accent-500 text-white shadow-lift">
                  <step.icon className="h-11 w-11" strokeWidth={1.8} />
                </div>
                <span className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-white text-sm font-extrabold text-primary-700 shadow-card">
                  {toFa(i + 1)}
                </span>
              </div>
              <h3 className="mt-6 text-lg font-extrabold text-primary-900">{step.title}</h3>
              <p className="mt-3 max-w-xs text-sm leading-7 text-slate-500">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#doctors"
            className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-l from-primary-600 to-primary-700 px-8 py-4 text-base font-bold text-white shadow-lift transition-all hover:-translate-y-0.5"
          >
            همین حالا شروع کنید
            <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
