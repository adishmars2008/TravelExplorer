import { TRAVEL_TIPS } from '../data/places';

export function TipsPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="max-w-2xl">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0f172a]">
          5 Simple Travel Tips
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-[#475569]">
          Practical habits that help you save money, skip crowds, and enjoy every stop comfortably.
        </p>
      </div>

      <div className="mt-9 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {TRAVEL_TIPS.map((tip) => (
          <article
            key={tip.id}
            className="flex flex-col rounded-2xl border border-[#e2e8f0] bg-white p-6 transition-colors hover:border-[#93c5fd]"
          >
            <span className="text-sm font-bold text-[#1d4ed8] tabular-nums">
              Tip {tip.number}
            </span>
            <h2 className="mt-2 text-lg font-bold text-[#0f172a]">{tip.title}</h2>
            <p className="mt-2 text-sm font-medium text-[#334155]">{tip.summary}</p>
            <p className="mt-3 text-sm leading-relaxed text-[#475569]">{tip.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
