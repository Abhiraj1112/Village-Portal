import SectionHeading from "./SectionHeading";
import { portalData } from "../data/portalData";

function SocialPostCard({ post }) {
  return (
    <article className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_18px_50px_rgba(15,23,42,0.06)]">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
            {post.platform}
          </p>
          <h3 className="mt-1 text-lg font-bold text-slate-900">{post.title}</h3>
        </div>
        <div className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          Live
        </div>
      </div>

      <div className="relative min-h-[220px] bg-gradient-to-br from-emerald-600 via-emerald-700 to-amber-600 p-5 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.20),_transparent_28%),radial-gradient(circle_at_bottom_left,_rgba(255,255,255,0.12),_transparent_26%)]" />

        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-emerald-100">
                Surypura Gram Vikas
              </p>
              <p className="mt-2 text-sm text-emerald-50">{post.visualLabel}</p>
            </div>
            <div className="rounded-2xl bg-white/10 px-3 py-2 text-lg">🌾</div>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3">
            <div className="rounded-2xl bg-white/10 p-3 text-center backdrop-blur">
              <div className="text-2xl">📘</div>
              <p className="mt-2 text-[11px] text-emerald-50">Education</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-3 text-center backdrop-blur">
              <div className="text-2xl">🚜</div>
              <p className="mt-2 text-[11px] text-emerald-50">Farmers</p>
            </div>
            <div className="rounded-2xl bg-white/10 p-3 text-center backdrop-blur">
              <div className="text-2xl">🛣️</div>
              <p className="mt-2 text-[11px] text-emerald-50">Roads</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 py-5">
        <p className="text-sm leading-7 text-slate-600">{post.text}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {post.hashtags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between">
          <button className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800">
            {post.cta}
          </button>

          <div className="flex gap-3 text-sm text-slate-500">
            <span>♡ 1.2K</span>
            <span>↗ Share</span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function SocialMediaPosts() {
  return (
    <section className="mt-10">
      <SectionHeading
        eyebrow="Social Media Posts"
        title="गांव की आवाज़ को डिजिटल रूप में पेश करें"
        subtitle="ये पोस्ट भावनात्मक, भरोसेमंद और ग्रामीण पहचान से जुड़ी हुई हैं — ताकि लोग अपनेपन के साथ संदेश को महसूस करें।"
      />

      <div className="grid gap-6 md:grid-cols-2">
        {portalData.socialPosts.map((post) => (
          <SocialPostCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}