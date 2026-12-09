import { useEffect, useState } from 'react';
import { Menu, X, HeartPulse, Phone } from 'lucide-react';

const navLinks = [
  { label: 'خانه', href: '#home' },
  { label: 'تخصص‌ها', href: '#specialties' },
  { label: 'پزشکان', href: '#doctors' },
  { label: 'مشاوره آنلاین', href: '#consultation' },
  { label: 'سوالات متداول', href: '#faq' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 shadow-soft backdrop-blur-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="container-narrow flex h-18 items-center justify-between py-3">
        <a href="#home" className="flex items-center gap-2.5">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-600 to-accent-500 text-white shadow-soft">
            <HeartPulse className="h-6 w-6" strokeWidth={2.2} />
          </span>
          <span className="flex flex-col leading-tight">
            <span className={`text-xl font-extrabold transition-colors ${scrolled ? 'text-primary-900' : 'text-primary-900'}`}>
              نوبت‌یار
            </span>
            <span className={`text-[11px] font-medium transition-colors ${scrolled ? 'text-slate-500' : 'text-slate-500'}`}>
              همراه سلامتی شما
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-primary-50 hover:text-primary-700"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="tel:02191001234"
            className="flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-primary-700 transition-colors hover:bg-primary-50"
          >
            <Phone className="h-4 w-4" />
            <span dir="ltr">۰۲۱-۹۱۰۰۱۲۳۴</span>
          </a>
          <a
            href="#doctors"
            className="rounded-full bg-gradient-to-l from-primary-600 to-primary-700 px-5 py-2.5 text-sm font-bold text-white shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-lift"
          >
            ورود / ثبت‌نام
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors lg:hidden ${
            scrolled ? 'bg-primary-50 text-primary-700' : 'bg-white/80 text-primary-700 shadow-soft'
          }`}
          aria-label="منو"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-primary-100 bg-white/95 px-4 pb-6 pt-3 backdrop-blur-lg lg:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-primary-50 hover:text-primary-700"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#doctors"
              onClick={() => setOpen(false)}
              className="mt-3 rounded-xl bg-primary-600 px-4 py-3 text-center text-sm font-bold text-white shadow-soft"
            >
              ورود / ثبت‌نام
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
