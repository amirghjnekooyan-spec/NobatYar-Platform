import { HeartPulse, Phone, Mail, MapPin, Instagram, Send, Linkedin, Twitter } from 'lucide-react';

const quickLinks = [
  { label: 'خانه', href: '#home' },
  { label: 'تخصص‌های پزشکی', href: '#specialties' },
  { label: 'پزشکان', href: '#doctors' },
  { label: 'مشاوره آنلاین', href: '#consultation' },
  { label: 'سوالات متداول', href: '#faq' },
];

const supportLinks = [
  'راهنمای رزرو نوبت',
  'پیگیری شکایات',
  'قوانین و مقررات',
  'سیاست حفظ حریم خصوصی',
  'همکاری با پزشکان',
];

export default function Footer() {
  return (
    <footer className="bg-primary-950 text-slate-300">
      <div className="container-narrow py-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a href="#home" className="flex items-center gap-2.5">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 text-white">
                <HeartPulse className="h-6 w-6" strokeWidth={2.2} />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-xl font-extrabold text-white">نوبت‌یار</span>
                <span className="text-[11px] font-medium text-slate-400">همراه سلامتی شما</span>
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-8 text-slate-400">
              نوبت‌یار، پلتفرم جامع مشاوره پزشکی آنلاین و رزرو نوبت، دسترسی شما به بهترین پزشکان کشور را از هر مکان ممکن می‌کند.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[Instagram, Send, Twitter, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="شبکه اجتماعی"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-slate-400 transition-all hover:-translate-y-0.5 hover:bg-accent-500 hover:text-white"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-base font-extrabold text-white">دسترسی سریع</h3>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-slate-400 transition-colors hover:text-accent-400">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-base font-extrabold text-white">لینک‌های پشتیبانی</h3>
            <ul className="mt-5 space-y-3">
              {supportLinks.map((label) => (
                <li key={label}>
                  <a href="#" className="text-sm text-slate-400 transition-colors hover:text-accent-400">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-base font-extrabold text-white">اطلاعات تماس</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-accent-400" />
                <span dir="ltr" className="text-slate-400">۰۲۱-۹۱۰۰۱۲۳۴</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-accent-400" />
                <span dir="ltr" className="text-slate-400">support@nobatyar.ir</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-accent-400" />
                <span className="text-slate-400">تهران، خیابان ولیعصر، بالاتر از میدان ونک، پلاک ۱۲۴</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-slate-500">© ۱۴۰۴ نوبت‌یار — تمامی حقوق محفوظ است.</p>
          <p className="text-xs text-slate-500">ساخته شده با علاقه برای سلامتی شما</p>
        </div>
      </div>
    </footer>
  );
}
