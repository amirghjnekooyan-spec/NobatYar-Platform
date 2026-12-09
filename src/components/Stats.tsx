import { useEffect, useRef, useState } from 'react';
import { stats, toFa } from '@/data';

function useCountUp(target: number, duration = 1800) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(target * eased));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return { ref, value };
}

function StatItem({ target, suffix, label }: { target: number; suffix: string; label: string }) {
  const { ref, value } = useCountUp(target);
  return (
    <div className="flex flex-col items-center rounded-3xl bg-white/10 p-6 backdrop-blur-sm transition-colors hover:bg-white/15">
      <span ref={ref} className="text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
        {toFa(value.toLocaleString('fa-IR'))}
        {suffix}
      </span>
      <span className="mt-3 text-sm font-semibold text-white/75 sm:text-base">{label}</span>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-l from-primary-800 via-primary-700 to-accent-700 py-16 lg:py-20">
      <div className="pointer-events-none absolute inset-0 opacity-20">
        <div className="absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-white blur-3xl" />
        <div className="absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-accent-300 blur-3xl" />
      </div>
      <div className="container-narrow relative">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-extrabold text-white sm:text-3xl lg:text-4xl">نوبت‌یار در یک نگاه</h2>
          <p className="mt-3 text-sm font-medium text-white/70 sm:text-base">
            آمار نمایشی برای معرفی مقیاس پلتفرم
          </p>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {stats.map((stat) => (
            <StatItem key={stat.id} target={stat.value} suffix={stat.suffix} label={stat.label} />
          ))}
        </div>
      </div>
    </section>
  );
}
