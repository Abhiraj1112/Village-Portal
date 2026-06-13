import { portalData } from "../data/portalData";
import { Link } from "react-router-dom";

export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-emerald-50 via-white to-amber-50 px-5 py-8 shadow-[0_20px_80px_rgba(15,23,42,0.08)] md:px-10 md:py-14">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(16,185,129,0.10),_transparent_34%),radial-gradient(circle_at_bottom_left,_rgba(245,158,11,0.10),_transparent_28%)]" />

      <div className="relative grid items-center gap-10 md:grid-cols-2">
        <div>
          <div className="inline-flex items-center rounded-full border border-emerald-200 bg-white/80 px-4 py-2 text-xs font-semibold text-emerald-700 shadow-sm backdrop-blur">
            ग्राम विकास • शिक्षा • किसान • सड़क • पंचायत • डिजिटल पहचान
          </div>

          <h1 className="mt-5 text-3xl font-black leading-tight text-slate-900 md:text-5xl">
            {portalData.heroTitle}
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600 md:text-base">
            {portalData.heroSubtitle}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
                      <Link to="/schemes">

                          <button
                              className="rounded-full bg-emerald-600 px-5 py-3 text-white">
                              विकास योजनाएँ देखें
                          </button>

                      </Link>
                      <Link to="/panchayat">

                          <button
                              className="rounded-full border px-5 py-3">
                              पंचायत पोर्टल खोलें
                          </button>

                      </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {portalData.stats.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/70 bg-white/80 p-4 shadow-sm backdrop-blur"
              >
                <div className="text-2xl font-extrabold text-slate-900">
                  {item.value}
                </div>
                <div className="mt-1 text-xs font-medium text-slate-500">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -left-4 top-10 h-24 w-24 rounded-full bg-emerald-200/60 blur-2xl" />
          <div className="absolute -right-6 bottom-6 h-28 w-28 rounded-full bg-amber-200/70 blur-2xl" />

          <div className="relative overflow-hidden rounded-[2rem] border border-white/60 bg-slate-900 p-5 text-white shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-emerald-300">
                  Development Ambassador
                </p>
                <h3 className="mt-2 text-2xl font-bold">{portalData.leaderName}</h3>
                <p className="mt-1 text-sm text-slate-300">
                  {portalData.leaderRole}
                </p>
              </div>

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-2xl">
                🌾
              </div>
            </div>

            <div className="mt-6 rounded-[1.5rem] bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-700 p-5">
              <div className="rounded-[1.25rem] bg-white/10 p-4 backdrop-blur">
                <p className="text-sm font-medium text-emerald-100">
                  “हमारा गांव तभी आगे बढ़ेगा जब हर घर तक शिक्षा, हर खेत तक सहायता,
                  और हर नागरिक तक डिजिटल पहचान पहुंचेगी।”
                </p>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                <div className="rounded-2xl bg-white/10 p-3 text-center">
                  <div className="text-xl">👨‍🌾</div>
                  <p className="mt-2 text-xs text-emerald-50">किसान</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-3 text-center">
                  <div className="text-xl">👩‍🏫</div>
                  <p className="mt-2 text-xs text-emerald-50">शिक्षा</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-3 text-center">
                  <div className="text-xl">🏠</div>
                  <p className="mt-2 text-xs text-emerald-50">पंचायत</p>
                </div>
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {portalData.highlights.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-100"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}