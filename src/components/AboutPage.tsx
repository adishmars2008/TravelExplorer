import { ArrowRight } from 'lucide-react';
import { HERO_MOUNTAINS_BEACH } from '../data/places';
import { PageRoute } from '../types/place';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center rounded-3xl border border-[#e2e8f0] bg-[#f4f7fb] p-6 sm:p-10">
        <div className="md:col-span-6 overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white aspect-[4/3]">
          <img
            src={HERO_MOUNTAINS_BEACH}
            alt="Mountains and beach view from my travel stories"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="md:col-span-6">
          <p className="text-xs font-semibold text-[#1d4ed8]">About Me</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-[#0f172a]">
            Travel Explorer
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#334155]">
            Hi, I am a Travel Explorer. I love to visit new places and share my stories.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#475569]">
            From quiet coastal sunrises in Kanyakumari and Pondicherry to crisp misty mornings in Ooty and Manali, I collect honest timings, rupee budgets, local food stops, and the best cups of tea along the road.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('places')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#1d4ed8] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1e40af] transition-colors"
            >
              View Places
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="rounded-xl border border-[#cbd5e1] bg-white px-5 py-2.5 text-sm font-semibold text-[#0f172a] hover:border-[#1d4ed8] hover:text-[#1d4ed8] transition-colors"
            >
              Contact Me
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
