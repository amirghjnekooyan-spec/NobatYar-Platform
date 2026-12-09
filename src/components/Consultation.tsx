import { ShieldCheck, Video, MessageSquareText, CalendarCheck2, FileText, CheckCircle2 } from 'lucide-react';
import { toFa } from '@/data';
import SafeImage from '@/components/SafeImage';

const features = [
  {
    icon: ShieldCheck,
    title: 'مشاوره امن و محرمانه',
    description: 'تمام گفتگوها با رمزنگاری پیشرفته محافظت می‌شوند و اطلاعات پزشکی شما هرگز در اختیار دیگران قرار نمی‌گیرد.',
  },
  {
    icon: Video,
    title: 'مشاوره تصویری',
    description: 'صحت‌وجه با پزشک خود صحبت کنید؛ گویی در مطب هستید، اما در خانه خودتان.',
  },
  {
    icon: MessageSquareText,
    title: 'مشاوره متنی',
    description: 'سوالات و تصاویر خود را بفرستید و پاسخ تخصصی را در کوتاه‌ترین زمان دریافت کنید.',
  },
  {
    icon: CalendarCheck2,
    title: 'زمان‌بندی هوشمند',
    description: 'زمان‌های خالی پزشکان را ببینید و نوبت دلخواه خود را در چند ثانیه قطعی کنید.',
  },
  {
    icon: FileText,
    title: 'نسخه دیجیتال',
    description: 'نسخه و توصیه‌های پزشک بلافاصله پس از مشاوره به‌صورت دیجیتال در اختیار شماست.',
  },
];

export default function Consultation() {
  return (
    <section id="consultation" className="bg-white py-16 lg:py-24">
      <div className="container-narrow grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative order-2 lg:order-1">
          <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-tl from-primary-200/60 to-accent-200/60 blur-2xl" />
          <SafeImage
            src="/images/consultation.jpg"
            alt="مشاوره آنلاین پزشک با بیمار از طریق لپ‌تاپ"
            className="relative aspect-[4/3] w-full rounded-[2rem] object-cover shadow-lift"
          />
          <div className="absolute -bottom-6 right-6 flex items-center gap-3 rounded-2xl bg-white/95 px-5 py-4 shadow-lift backdrop-blur animate-float-slow">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
              <ShieldCheck className="h-6 w-6" />
            </span>
            <div>
              <p className="text-sm font-extrabold text-primary-900">۱۰۰٪ امن و محرمانه</p>
              <p className="text-xs text-slate-500">گفتگوی رمزنگاری‌شده سرتاسری</p>
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <span className="text-sm font-bold uppercase tracking-widest text-accent-600">مشاوره الکترونیک</span>
          <h2 className="section-title mt-2">مطب شما، هرجا که هستید</h2>
          <p className="section-subtitle">
            با مشاوره الکترونیک نوبت‌یار، بدون نیاز به رفت‌وآمد و معطلی، از هر نقطه ایران به پزشکان متخصص دسترسی دارید.
          </p>

          <ul className="mt-8 space-y-5">
            {features.map((feature) => (
              <li key={feature.title} className="flex gap-4 rounded-2xl p-3 transition-colors hover:bg-primary-50">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
                  <feature.icon className="h-6 w-6" strokeWidth={1.9} />
                </span>
                <div>
                  <h3 className="flex items-center gap-1.5 text-base font-extrabold text-primary-900">
                    {feature.title}
                    <CheckCircle2 className="h-4 w-4 text-accent-500" />
                  </h3>
                  <p className="mt-1 text-sm leading-7 text-slate-500">{feature.description}</p>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-8 text-xs font-medium text-slate-400">
            بیش از {toFa('۴۸٬۰۰۰')} مشاوره الکترونیک موفق در سال گذشته — آمار نمایشی
          </p>
        </div>
      </div>
    </section>
  );
}
