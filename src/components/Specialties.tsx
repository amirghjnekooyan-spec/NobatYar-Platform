import { ArrowLeft } from 'lucide-react';
import { specialties } from '@/data';
import SafeImage from '@/components/SafeImage';

export default function Specialties() {
  return (
    <section id="specialties" className="py-16 lg:py-24">
      <div className="container-narrow">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-accent-600">تخصص‌های پزشکی</span>
          <h2 className="section-title mt-2">در هر زمینه‌ای، پزشک متخصص داریم</h2>
          <p className="section-subtitle">
            از قلب و اعصاب تا سلامت روان، در تمام زمینه‌های پزشکی به متخصصان برجسته دسترسی دارید.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {specialties.map((specialty) => (
            <a
              key={specialty.id}
              href="#doctors"
              className="group relative overflow-hidden rounded-3xl shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift"
            >
              <div className="aspect-[4/5] w-full overflow-hidden sm:aspect-[3/4]">
                <SafeImage
                  src={specialty.image}
                  alt={specialty.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary-950/85 via-primary-900/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <h3 className="text-base font-extrabold text-white sm:text-lg">{specialty.name}</h3>
                <p className="mt-1 text-xs font-medium text-white/75">{specialty.doctors}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-accent-300 opacity-0 transition-all duration-300 group-hover:opacity-100">
                  مشاهده پزشکان
                  <ArrowLeft className="h-3.5 w-3.5" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
