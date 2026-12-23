import { useEffect, useState } from 'react';
import { Check, Copy, Trash2, X } from 'lucide-react';
import { Destination } from '../types/destination';
import { formatInr } from '../utils/storage';

interface SavedTripDrawerProps {
  savedDestinations: Destination[];
  onClose: () => void;
  onSelect: (destination: Destination) => void;
  onRemove: (id: string) => void;
}

export function SavedTripDrawer({
  savedDestinations,
  onClose,
  onSelect,
  onRemove,
}: SavedTripDrawerProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  const totalBudget = savedDestinations.reduce((acc, d) => acc + d.budget.totalPerPerson, 0);
  const totalHours = savedDestinations.reduce((acc, d) => acc + d.durationHours, 0);

  const handleCopy = async () => {
    const lines = [
      'Explore The World With Me — Tamil Nadu Trip Plan',
      `Estimated total: ${formatInr(totalBudget)} per person · ${totalHours.toFixed(1)} hrs across ${savedDestinations.length} spots`,
      '',
      ...savedDestinations.map(
        (d, idx) =>
          `${idx + 1}. ${d.name} (${d.district})\n   Best time: ${d.bestTimeOfDay} · Duration: ${d.durationLabel} · Budget: ${formatInr(d.budget.totalPerPerson)}\n   Tea spot: ${d.teaSpots[0]?.name || 'Local stall'} (${d.teaSpots[0]?.specialty || ''})`,
      ),
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="saved-trip-title"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#e4e7ea] px-6 py-4">
          <h2 id="saved-trip-title" className="font-display text-xl font-semibold text-[#111518]">
            Saved trip ({savedDestinations.length})
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved trip list"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#e4e7ea] text-[#556068] hover:text-[#111518] transition-colors"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {savedDestinations.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-display text-lg text-[#111518]">No spots saved yet</p>
              <p className="mt-2 text-sm text-[#556068] max-w-xs mx-auto">
                Bookmark hidden gems, local eateries, or tea stops to estimate your total Tamil Nadu budget and time.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#e4e7ea]">
              {savedDestinations.map((spot) => (
                <li key={spot.id} className="py-4 flex items-start justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelect(spot);
                    }}
                    className="min-w-0 text-left group"
                  >
                    <p className="text-xs text-[#556068]">
                      {spot.district} · {spot.durationLabel}
                    </p>
                    <p className="mt-0.5 font-medium text-sm text-[#111518] group-hover:text-[#0e4d45] transition-colors">
                      {spot.name}
                    </p>
                    <p className="mt-1 text-xs text-[#4b555c] tabular-nums">
                      {spot.bestTimeOfDay} · {formatInr(spot.budget.totalPerPerson)}
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemove(spot.id)}
                    aria-label={`Remove ${spot.name} from trip`}
                    className="shrink-0 flex h-8 w-8 items-center justify-center rounded-lg text-[#556068] hover:text-red-700 hover:bg-red-50 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {savedDestinations.length > 0 && (
          <div className="border-t border-[#e4e7ea] bg-[#f8faf9] px-6 py-5 space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="block text-xs text-[#556068]">Total estimated budget</span>
                <span className="block mt-0.5 text-lg font-semibold text-[#111518] tabular-nums">
                  {formatInr(totalBudget)}
                </span>
              </div>
              <div className="text-right">
                <span className="block text-xs text-[#556068]">Total time</span>
                <span className="block mt-0.5 text-lg font-semibold text-[#111518] tabular-nums">
                  {totalHours.toFixed(1)} hrs
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#0e4d45] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#0a3c36] transition-colors"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  Copied itinerary
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  Copy itinerary
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
