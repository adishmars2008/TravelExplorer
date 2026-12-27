import { Calendar, IndianRupee } from 'lucide-react';
import type { Place } from '../types/place';

import Kanyakumari from './pics/kanyakumari.jpeg';
import Goa from './pics/goa.jpeg';
import Manali from './pics/manali.jpeg';
import Ooty from './pics/ooty.jpeg';
import Pondicherry from './pics/pondicherry.jpeg';

// Separate images for each destination
const placeImages: Record<string, string> = {
  kanyakumari: Kanyakumari,
  goa: Goa,
  manali: Manali,
  ooty: Ooty,
  pondicherry: Pondicherry,
  pondichery: Pondicherry,
};

interface PlacesPageProps {
  places: Place[];
  onViewPlace: (placeId: string) => void;
}

export function PlacesPage({
  places,
  onViewPlace,
}: PlacesPageProps) {
  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Page Heading */}
      <div className="max-w-2xl">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0f172a]">
          Top Places to Visit
        </h1>

        <p className="mt-2.5 text-sm sm:text-base text-[#475569]">
          Five coastal and mountain favorites across India
          with best visiting times, budgets in rupees,
          and detailed travel guides.
        </p>
      </div>

      {/* Destination Cards */}
      <div className="mt-9 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {places.map((place) => {
          const localImage =
            placeImages[place.id.toLowerCase()] ||
            placeImages[place.name.toLowerCase()];

          return (
            <article
              key={place.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white transition-colors duration-200 hover:border-[#93c5fd]"
            >
              {/* Destination Image */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#f4f7fb]">
                {localImage && (
                  <img
                    src={localImage}
                    alt={place.name}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                )}
              </div>

              {/* Destination Details */}
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <p className="text-xs font-medium text-[#1d4ed8]">
                  {place.regionLabel}
                </p>

                <h2 className="mt-1 text-xl font-bold text-[#0f172a]">
                  {place.name}
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-[#475569] line-clamp-2">
                  {place.shortDescription}
                </p>

                {/* Best Time and Budget */}
                <div className="mt-5 space-y-2 border-t border-[#e2e8f0] pt-4 text-xs sm:text-sm">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-[#475569]">
                      <Calendar
                        className="h-3.5 w-3.5 text-[#1d4ed8]"
                        aria-hidden="true"
                      />
                      Best Time
                    </span>

                    <span className="font-semibold text-[#0f172a] text-right">
                      {place.bestTimeToVisit}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-[#475569]">
                      <IndianRupee
                        className="h-3.5 w-3.5 text-[#1d4ed8]"
                        aria-hidden="true"
                      />
                      Budget
                    </span>

                    <span className="font-semibold text-[#0f172a] tabular-nums text-right">
                      {place.budgetRangeLabel}
                    </span>
                  </div>
                </div>

                {/* View Place Button */}
                <div className="mt-auto pt-5">
                  <button
                    type="button"
                    onClick={() => onViewPlace(place.id)}
                    className="w-full rounded-xl bg-[#1d4ed8] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1e40af] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8]"
                  >
                    View Place
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}