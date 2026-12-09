import { Star, Quote } from 'lucide-react';
import { testimonials, type Testimonial } from '@/data';

function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <div className="relative flex h-full flex-col rounded-3xl bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <Quote className="absolute left-6 top-6 h-8 w-8 text-accent-200" />
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`h-4 w-4 ${i < item.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`}
          />
        ))}
      </div>
      <p className="mt-4 flex-1 text-sm leading-8 text-slate-600">«{item.text}»</p>
      <div className="mt-6 flex items-center gap-3 border-t border-dashed border-slate-100 pt-5">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="h-12 w-12 rounded-full object-cover ring-2 ring-accent-200"
        />
        <div>
          <p className="text-sm font-extrabold text-primary-900">{item.name}</p>
          <p className="text-xs text-slate-400">{item.city}</p>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="py-16 lg:py-24">
      <div className="container-narrow">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-accent-600">نظرات بیماران</span>
          <h2 className="section-title mt-2">تجربه کاربران نوبت‌یار</h2>
          <p className="section-subtitle">
            هزاران بیمار در سراسر کشور، مسیر سلامتی خود را با نوبت‌یار هموار کرده‌اند.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <TestimonialCard key={item.id} item={item} />
          ))}
        </div>

        <p className="mt-8 text-center text-xs font-medium text-slate-400">
          نظرات نمایشی برای معرفی امکانات پلتفرم است.
        </p>
      </div>
    </section>
  );
}
