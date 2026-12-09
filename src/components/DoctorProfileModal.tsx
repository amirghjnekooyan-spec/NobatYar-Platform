import { useEffect, useState } from 'react';
import {
  X,
  Star,
  Clock,
  BadgeCheck,
  GraduationCap,
  Stethoscope,
  CalendarCheck,
  CalendarDays,
  MessageSquareText,
  ArrowLeft,
  Lock,
} from 'lucide-react';
import { toFa, formatToman, type Doctor } from '@/data';
import { profiles, getSchedule, type SlotStatus } from '@/doctorProfiles';

interface Props {
  doctor: Doctor;
  onClose: () => void;
}

const slotStyles: Record<SlotStatus, { className: string; label: string }> = {
  free: {
    className: 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100 cursor-pointer',
    label: 'آزاد',
  },
  booked: {
    className: 'bg-rose-50 text-rose-400 border-rose-100 cursor-not-allowed',
    label: 'پر',
  },
  off: {
    className: 'bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed',
    label: 'تعطیل',
  },
};

export default function DoctorProfileModal({ doctor, onClose }: Props) {
  const [tab, setTab] = useState<'schedule' | 'reviews'>('schedule');
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const profile = profiles[doctor.id];
  const schedule = getSchedule(doctor);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  if (!profile) return null;

  const handleBook = () => {
    if (selectedSlot) {
      alert(`نوبت شما برای ${selectedSlot} پیش‌ثبت شد. برای قطعی، وارد حساب کاربری شوید.`);
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-primary-950/60 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-lift sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="بستن"
          className="absolute left-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-slate-500 shadow-soft transition-colors hover:bg-rose-50 hover:text-rose-500"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="overflow-y-auto">
          {/* سربرگ پروفایل */}
          <div className="relative bg-gradient-to-l from-primary-700 to-accent-600 px-6 pb-16 pt-8 sm:px-8">
            <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:items-end sm:text-right">
              <img
                src={doctor.image}
                alt={doctor.name}
                className="h-28 w-28 rounded-3xl border-4 border-white/40 object-cover object-top shadow-lift"
              />
              <div className="flex-1">
                <h2 className="flex items-center justify-center gap-2 text-2xl font-extrabold text-white sm:justify-start">
                  {doctor.name}
                  <BadgeCheck className="h-6 w-6 text-accent-300" />
                </h2>
                <p className="mt-1 text-sm font-semibold text-white/85">{doctor.specialty}</p>
                <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs font-medium text-white/80 sm:justify-start">
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-4 w-4" />
                    {toFa(doctor.experience)} سال سابقه
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Star className="h-4 w-4 fill-amber-300 text-amber-300" />
                    {toFa(doctor.rating)} ({toFa(doctor.reviews)} نظر)
                  </span>
                  <span className={doctor.available ? 'text-emerald-200' : 'text-white/70'}>
                    {doctor.available ? '● آماده مشاوره آنی' : '● نوبت‌دهی آینده'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="-mt-10 space-y-6 px-6 pb-8 sm:px-8">
            {/* کارت هزینه و رزرو */}
            <div className="flex flex-col items-center justify-between gap-4 rounded-2xl bg-white p-5 shadow-card sm:flex-row">
              <div className="text-center sm:text-right">
                <p className="text-xs font-medium text-slate-500">هزینه مشاوره آنلاین</p>
                <p className="mt-1 text-lg font-extrabold text-primary-800">{formatToman(doctor.fee)}</p>
              </div>
              <button
                onClick={handleBook}
                disabled={!selectedSlot}
                className={`flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold shadow-soft transition-all ${
                  selectedSlot
                    ? 'bg-primary-600 text-white hover:bg-primary-700'
                    : 'cursor-not-allowed bg-slate-100 text-slate-400'
                }`}
              >
                <CalendarCheck className="h-5 w-5" />
                {selectedSlot ? `رزرو ${selectedSlot}` : 'ابتدا یک زمان را انتخاب کنید'}
                {selectedSlot && <ArrowLeft className="h-4 w-4" />}
              </button>
            </div>

            {/* بیوگرافی */}
            <div className="rounded-2xl bg-primary-50/70 p-5">
              <h3 className="flex items-center gap-2 text-base font-extrabold text-primary-900">
                <Stethoscope className="h-5 w-5 text-accent-600" />
                درباره پزشک
              </h3>
              <p className="mt-3 text-sm leading-8 text-slate-600">{profile.bio}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {profile.services.map((s) => (
                  <span key={s} className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-primary-700 shadow-soft">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* تحصیلات */}
            <div className="rounded-2xl bg-white p-5 shadow-card">
              <h3 className="flex items-center gap-2 text-base font-extrabold text-primary-900">
                <GraduationCap className="h-5 w-5 text-accent-600" />
                تحصیلات و مدارک
              </h3>
              <ul className="mt-3 space-y-2.5">
                {profile.education.map((e) => (
                  <li key={e} className="flex items-start gap-2 text-sm text-slate-600">
                    <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-500" />
                    {e}
                  </li>
                ))}
              </ul>
            </div>

            {/* تب‌ها */}
            <div className="overflow-hidden rounded-2xl bg-white shadow-card">
              <div className="flex border-b border-slate-100">
                <button
                  onClick={() => setTab('schedule')}
                  className={`flex flex-1 items-center justify-center gap-2 py-4 text-sm font-bold transition-colors ${
                    tab === 'schedule'
                      ? 'border-b-2 border-accent-500 text-accent-600'
                      : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  <CalendarDays className="h-4 w-4" />
                  برنامه هفتگی
                </button>
                <button
                  onClick={() => setTab('reviews')}
                  className={`flex flex-1 items-center justify-center gap-2 py-4 text-sm font-bold transition-colors ${
                    tab === 'reviews'
                      ? 'border-b-2 border-accent-500 text-accent-600'
                      : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  <MessageSquareText className="h-4 w-4" />
                  نظرات بیماران ({toFa(profile.reviews.length)})
                </button>
              </div>

              {tab === 'schedule' && (
                <div className="p-5">
                  <p className="text-xs font-medium text-slate-400">
                    زمان‌های آزاد را انتخاب کنید و سپس دکمه رزرو را بزنید.
                  </p>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {schedule.map((day) => (
                      <div key={day.day} className="rounded-xl border border-slate-100 p-3">
                        <p className="text-center text-xs font-extrabold text-primary-800">{day.day}</p>
                        <div className="mt-2 space-y-1.5">
                          {day.slots.map((slot) => {
                            const style = slotStyles[slot.status];
                            const isSelected =
                              slot.status === 'free' && selectedSlot === `${day.day} ${slot.time}`;
                            return (
                              <button
                                key={day.day + slot.time}
                                disabled={slot.status !== 'free'}
                                onClick={() =>
                                  setSelectedSlot(
                                    selectedSlot === `${day.day} ${slot.time}`
                                      ? null
                                      : `${day.day} ${slot.time}`,
                                  )
                                }
                                className={`flex w-full items-center justify-between rounded-lg border px-3 py-1.5 text-[11px] font-semibold transition-colors ${style.className} ${
                                  isSelected ? '!bg-primary-600 !text-white !border-primary-600' : ''
                                }`}
                              >
                                <span dir="ltr">{slot.time}</span>
                                <span>{isSelected ? 'انتخاب شد' : style.label}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="mt-4 flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
                    <Lock className="h-3.5 w-3.5" />
                    پرداخت امن و بازگشت وجه در صورت لغو تا ۷۲ ساعت پیش از نوبت.
                  </p>
                </div>
              )}

              {tab === 'reviews' && (
                <div className="divide-y divide-slate-100">
                  {profile.reviews.map((review) => (
                    <div key={review.name} className="p-5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-100 text-sm font-extrabold text-primary-700">
                            {review.name.charAt(0)}
                          </span>
                          <div>
                            <p className="text-sm font-extrabold text-primary-900">{review.name}</p>
                            <p className="text-[11px] text-slate-400">بیمار تأییدشده — {review.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-0.5">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`h-3.5 w-3.5 ${i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="mt-3 text-sm leading-7 text-slate-600">{review.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
