import { ArrowRight } from 'lucide-react';
import { HERO_MOUNTAINS_BEACH } from '../data/places';
import { PageRoute } from '../types/place';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Big Hero Image of Mountains and Beach */}
      <section className="relative overflow-hidden rounded-3xl border border-[#e2e8f0] bg-[#0f172a] min-h-[430px] sm:min-h-[520px] flex items-end">
        <img
          src={HERO_MOUNTAINS_BEACH}
          alt="Lush green coastal mountains rising beside a sunny golden beach and crystal blue ocean"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/85 via-[#0f172a]/40 to-[#0f172a]/15"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-2xl p-7 sm:p-12 lg:p-14 text-white">
          <h1 className="text-[clamp(2.25rem,5vw,3.75rem)] font-bold leading-[1.08] tracking-tight">
            Explore The World With Me
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/90 font-normal max-w-lg">
            Discover new places, tips and budgets
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('places')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#1d4ed8] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-950/30 hover:bg-[#1e40af] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Explore Now
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Clean 3-column summary row */}
      <section className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
        <button
          type="button"
          onClick={() => onNavigate('places')}
          className="group text-left rounded-2xl border border-[#e2e8f0] bg-[#f4f7fb] p-6 hover:border-[#bfdbfe] hover:bg-[#eff6ff] transition-colors"
        >
          <p className="text-2xl font-bold text-[#1d4ed8] tabular-nums">5 Places</p>
          <p className="mt-1.5 text-sm text-[#334155]">
            Kanyakumari, Ooty, Goa, Manali, and Pondicherry with photos and Rupee budgets.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('tips')}
          className="group text-left rounded-2xl border border-[#e2e8f0] bg-[#f4f7fb] p-6 hover:border-[#bfdbfe] hover:bg-[#eff6ff] transition-colors"
        >
          <p className="text-2xl font-bold text-[#1d4ed8] tabular-nums">5 Travel Tips</p>
          <p className="mt-1.5 text-sm text-[#334155]">
            Simple, honest pointers to travel smarter, eat better, and save money.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('contact')}
          className="group text-left rounded-2xl border border-[#e2e8f0] bg-[#f4f7fb] p-6 hover:border-[#bfdbfe] hover:bg-[#eff6ff] transition-colors"
        >
          <p className="text-2xl font-bold text-[#1d4ed8]">Say Hello</p>
          <p className="mt-1.5 text-sm text-[#334155]">
            Reach out directly on WhatsApp or follow along on Instagram for updates.
          </p>
        </button>
      </section>
    </div>
  );
}
