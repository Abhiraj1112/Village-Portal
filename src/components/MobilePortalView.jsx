import { portalData } from "../data/portalData";

export default function MobilePortalView() {
  return (
    <section className="mt-10 lg:hidden">
      <div className="mb-4">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
          Mobile View
        </p>
        <h2 className="mt-2 text-2xl font-bold text-slate-900">
          तेज़, साफ़ और संदेश-केंद्रित मोबाइल अनुभव
        </h2>
      </div>

      <div className="mx-auto max-w-sm overflow-hidden rounded-[2.25rem] border border-slate-200 bg-white shadow-[0_25px_70px_rgba(15,23,42,0.10)]">
        <div className="bg-gradient-to-br from-emerald-700 via-emerald-600 to-teal-700 px-5 pb-5 pt-4 text-white">
          <div className="flex items-center justify-between text-xs text-emerald-50/90">
            <span>9:41</span>
            <span>5G • 100%</span>
          </div>

          <div className="mt-4">
            <p className="text-xs uppercase tracking-[0.25em] text-emerald-100">
              सूर्यपुरा
            </p>
            <h3 className="mt-2 text-2xl font-black leading-tight">
              {portalData.brandName}
            </h3>
            <p className="mt-2 text-sm text-emerald-50">
              {portalData.tagline}
            </p>
          </div>

          <div className="mt-5 rounded-[1.5rem] bg-white/10 p-4 backdrop-blur">
            <p className="text-sm font-semibold text-emerald-50">
              “गांव का विकास, हर नागरिक का अधिकार”
            </p>
            <p className="mt-2 text-xs leading-6 text-emerald-100">
              शिक्षा, किसान, सड़क, पंचायत और डिजिटल पहचान — सब एक स्क्रीन पर।
            </p>
          </div>
        </div>

        <div className="px-4 pb-5 pt-4">
          <div className="grid grid-cols-2 gap-3">
            {portalData.mobileCards.map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
              >
                <p className="text-sm font-bold text-slate-900">{card.title}</p>
                <p className="mt-2 text-xs leading-6 text-slate-600">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-2xl bg-amber-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
              Leader Message
            </p>
            <p className="mt-2 text-sm leading-7 text-slate-800">
              {portalData.leaderName} — एक ऐसा नेतृत्व जो गांव की जरूरतों को
              समझकर सरल, पारदर्शी और भरोसेमंद विकास लाता है।
            </p>
          </div>

          <div className="mt-4 flex items-center justify-between rounded-2xl bg-slate-900 px-4 py-3 text-white">
            <span className="text-sm font-semibold">आज की अपडेट</span>
            <span className="text-xs text-slate-300">देखें →</span>
          </div>
        </div>

        <div className="border-t border-slate-200 bg-white px-4 py-3">
          <div className="grid grid-cols-4 gap-2 text-center text-xs text-slate-600">
            <div className="rounded-2xl bg-slate-100 px-2 py-3">होम</div>
            <div className="rounded-2xl bg-slate-100 px-2 py-3">योजना</div>
            <div className="rounded-2xl bg-slate-100 px-2 py-3">सेवाएँ</div>
            <div className="rounded-2xl bg-emerald-600 px-2 py-3 font-semibold text-white">
              प्रोफ़ाइल
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}