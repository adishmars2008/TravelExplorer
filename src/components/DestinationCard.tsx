import { Bookmark, Camera } from 'lucide-react';
import { Destination } from '../types/destination';
import { formatInr } from '../utils/storage';
import { ImageWithFallback } from './ImageWithFallback';

interface DestinationCardProps {
  destination: Destination;
  isSaved: boolean;
  onSelect: (destination: Destination) => void;
  onToggleSave: (id: string) => void;
}

const CATEGORY_LABELS: Record<Destination['category'], string> = {
  'hidden-gem': 'Hidden Gem',
  'local-food': 'Local Food',
  'tea-spot': 'Tea & Tiffin',
};

export function DestinationCard({
  destination,
  isSaved,
  onSelect,
  onToggleSave,
}: DestinationCardProps) {
  const primaryImage = destination.images[0];
  const photoCount = destination.images.length;

  return (
    <article className="group flex flex-col bg-white border border-[#e4e7ea] rounded-xl overflow-hidden transition-colors duration-200 hover:border-[#c8cfd5]">
      <button
        type="button"
        onClick={() => onSelect(destination)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#f5f6f7] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e4d45]"
        aria-label={`Open details for ${destination.name}`}
      >
        <div className="h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.03]">
          <ImageWithFallback
            src={primaryImage?.url}
            alt={primaryImage?.caption || `${destination.name} in ${destination.district}, Tamil Nadu`}
            motif={destination.motif}
            district={destination.district}
            tamilName={destination.tamilName}
          />
        </div>
        {photoCount > 1 && (
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-md bg-black/70 px-2 py-1 text-[11px] font-medium text-white backdrop-blur-sm tabular-nums">
            <Camera className="h-3 w-3" aria-hidden="true" />
            {photoCount}
          </span>
        )}
      </button>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs text-[#556068] truncate">
              <span>{CATEGORY_LABELS[destination.category]}</span>
              <span aria-hidden="true" className="mx-1.5">·</span>
              <span>{destination.district}</span>
            </p>
            <button
              type="button"
              onClick={() => onSelect(destination)}
              className="mt-1 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e4d45] rounded-sm"
            >
              <h3 className="font-display text-xl font-semibold leading-snug text-[#111518] group-hover:text-[#0e4d45] transition-colors">
                {destination.name}
              </h3>
            </button>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(destination.id);
            }}
            aria-label={isSaved ? `Remove ${destination.name} from saved trip` : `Save ${destination.name} to trip`}
            aria-pressed={isSaved}
            className={`shrink-0 flex h-9 w-9 items-center justify-center rounded-lg border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e4d45] ${
              isSaved
                ? 'border-[#0e4d45] bg-[#0e4d45] text-white'
                : 'border-[#e4e7ea] text-[#556068] hover:border-[#0e4d45] hover:text-[#0e4d45]'
            }`}
          >
            <Bookmark className="h-4 w-4" fill={isSaved ? 'currentColor' : 'none'} aria-hidden="true" />
          </button>
        </div>

        <p className="mt-2.5 text-sm leading-relaxed text-[#4b555c] line-clamp-2">
          {destination.summary}
        </p>

        {destination.teaSpots[0] && (
          <p className="mt-3 text-xs text-[#0e4d45] truncate">
            Tea stop: <span className="font-medium text-[#111518]">{destination.teaSpots[0].name}</span>
          </p>
        )}

        <div className="mt-auto pt-4">
          <div className="border-t border-[#e4e7ea] pt-3.5 grid grid-cols-3 gap-2 text-xs">
            <div className="min-w-0">
              <span className="block text-[#556068]">Best time</span>
              <span className="block mt-0.5 font-medium text-[#111518] truncate tabular-nums">
                {destination.bestTimeOfDay.split('–')[0].trim()}
              </span>
            </div>
            <div className="min-w-0">
              <span className="block text-[#556068]">Duration</span>
              <span className="block mt-0.5 font-medium text-[#111518] tabular-nums">
                {destination.durationLabel}
              </span>
            </div>
            <div className="min-w-0 text-right">
              <span className="block text-[#556068]">Budget</span>
              <span className="block mt-0.5 font-semibold text-[#111518] tabular-nums">
                {formatInr(destination.budget.totalPerPerson)}
              </span>
            </div>
          </div>

          <div className="mt-3.5 flex items-center justify-between gap-2">
            <span className="text-[11px] text-[#556068] truncate">
              {destination.bestSeason}
            </span>
            <button
              type="button"
              onClick={() => onSelect(destination)}
              className="inline-flex items-center justify-center rounded-lg bg-[#0e4d45] px-4 py-1.5 text-xs font-medium text-white hover:bg-[#0a3c36] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e4d45]"
            >
              View
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
