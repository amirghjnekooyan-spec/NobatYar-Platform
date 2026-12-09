import { useState } from 'react';
import { ChevronDown, MessageCircleQuestion } from 'lucide-react';
import { faqs, toFa } from '@/data';

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 lg:py-24">
      <div className="container-narrow">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-accent-600">سوالات متداول</span>
          <h2 className="section-title mt-2">پاسخ سوالات خود را پیدا کنید</h2>
          <p className="section-subtitle">
            هر آنچه درباره مشاوره آنلاین، رزرو نوبت، پرداخت و پزشکان باید بدانید.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-3xl space-y-4">
          {faqs.map((faq, i) => {
            const open = openIndex === i;
            return (
              <div
                key={i}
                className={`overflow-hidden rounded-2xl bg-white shadow-card transition-all duration-300 ${
                  open ? 'ring-2 ring-accent-300' : 'hover:shadow-lift'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(open ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-right"
                  aria-expanded={open}
                >
                  <span className="flex items-center gap-3">
                    <MessageCircleQuestion
                      className={`h-5 w-5 shrink-0 transition-colors ${open ? 'text-accent-500' : 'text-primary-400'}`}
                    />
                    <span className="text-sm font-extrabold text-primary-900 sm:text-base">{faq.question}</span>
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-300 ${open ? 'rotate-180 text-accent-500' : ''}`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 pr-14 text-sm leading-8 text-slate-500">{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-10 text-center text-xs font-medium text-slate-400">
          {toFa(faqs.length)} پرسش پرتکرار کاربران نوبت‌یار — در صورت نیاز بیشتر با پشتیبانی تماس بگیرید.
        </p>
      </div>
    </section>
  );
}
