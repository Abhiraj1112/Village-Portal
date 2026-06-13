export default function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-8 max-w-3xl">
      <p className="mb-3 text-sm font-semibold tracking-[0.2em] text-emerald-700 uppercase">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-bold text-slate-900 md:text-4xl">{title}</h2>
      <p className="mt-3 text-sm leading-7 text-slate-600 md:text-base">
        {subtitle}
      </p>
    </div>
  );
}