import { useState } from 'react';
import { Star, Clock, CalendarCheck, ArrowLeft } from 'lucide-react';
import { doctors, formatToman, toFa, type Doctor } from '@/data';
import DoctorProfileModal from '@/components/DoctorProfileModal';
import SafeImage from '@/components/SafeImage';

function DoctorCard({ doctor, onOpenProfile }: { doctor: Doctor; onOpenProfile: (d: Doctor) => void }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lift">
      <div className="relative h-64 overflow-hidden">
        <SafeImage
          src={doctor.image}
          alt={doctor.name}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        <span
          className={`absolute top-4 right-4 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold shadow-soft ${
            doctor.available ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-600'
          }`}
        >
          <span className={`h-2 w-2 rounded-full ${doctor.available ? 'animate-pulse-soft bg-white' : 'bg-slate-400'}`} />
          {doctor.available ? 'آنی آماده' : 'نوبت‌دهی'}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-extrabold text-primary-900">{doctor.name}</h3>
        <p className="mt-1 text-sm font-semibold text-accent-600">{doctor.specialty}</p>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-slate-500">
          <span className="flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-primary-500" />
            {toFa(doctor.experience)} سال سابقه
          </span>
          <span className="flex items-center gap-1.5">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            <span className="font-bold text-slate-700">{toFa(doctor.rating)}</span>
            ({toFa(doctor.reviews)} نظر)
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-dashed border-slate-200 pt-4">
          <span className="text-xs font-medium text-slate-500">هزینه مشاوره</span>
          <span className="text-sm font-extrabold text-primary-800">{formatToman(doctor.fee)}</span>
        </div>

        <div className="mt-5 flex gap-2">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onOpenProfile(doctor);
            }}
            className="flex flex-1 items-center justify-center rounded-xl border-2 border-primary-100 py-2.5 text-sm font-bold text-primary-700 transition-colors hover:border-primary-300 hover:bg-primary-50"
          >
            مشاهده پروفایل
          </a>
          <a
            href="#"
            className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-primary-600 py-2.5 text-sm font-bold text-white transition-colors hover:bg-primary-700"
          >
            رزرو نوبت
            <ArrowLeft className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Doctors() {
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  return (
    <section id="doctors" className="bg-white py-16 lg:py-24">
      <div className="container-narrow">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-accent-600">پزشکان برتر</span>
          <h2 className="section-title mt-2">پزشکان منتخب نوبت‌یار</h2>
          <p className="section-subtitle">
            با برترین پزشکان کشور که با سال‌ها تجربه و بالاترین امتیاز رضایت بیماران، در کنار شما هستند.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {doctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} onOpenProfile={setSelectedDoctor} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-2xl border-2 border-primary-200 bg-primary-50 px-8 py-3.5 text-sm font-bold text-primary-700 transition-all hover:border-primary-400 hover:bg-primary-100"
          >
            <CalendarCheck className="h-5 w-5" />
            مشاهده همه پزشکان
          </a>
        </div>

        {selectedDoctor && (
          <DoctorProfileModal doctor={selectedDoctor} onClose={() => setSelectedDoctor(null)} />
        )}
      </div>
    </section>
  );
}
