import { useRef, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Clock,
  Coffee,
  ImagePlus,
  Trash2,
  Upload,
} from 'lucide-react';
import { Place, PlaceImage } from '../types/place';
import { formatRupees } from '../utils/placeStorage';
import { compressImageFile } from '../utils/storage';

import Kanyakumari from './pics/KanyaKumari.jpeg';
import Goa from './pics/Goa.jpeg';
import Manali from './pics/manali.jpeg';
import Ooty from './pics/Ooty.jpeg';
import Pondicherry from './pics/pondicherry.jpeg';
const localImages: Record<string, string> = {
  kanyakumari: Kanyakumari,
  goa: Goa,
  manali: Manali,
  ooty: Ooty,
  pondicherry: Pondicherry,
};

interface PlaceDetailPageProps {
  place: Place;
  onBack: () => void;
  onAddImage: (placeId: string, image: PlaceImage) => void;
  onRemoveImage: (placeId: string, imageId: string) => void;
}

export function PlaceDetailPage({
  place,
  onBack,
  onAddImage,
  onRemoveImage,
}: PlaceDetailPageProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showUpload, setShowUpload] = useState(false);
  const [mode, setMode] = useState<'file' | 'url'>('file');
  const [urlInput, setUrlInput] = useState('');
  const [captionInput, setCaptionInput] = useState('');
  const [error, setError] = useState('');
  const [processing, setProcessing] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const localImage =
  localImages[place.name.trim().toLowerCase()] ||
  localImages[place.id.trim().toLowerCase()];

const images: PlaceImage[] = [
  ...(localImage
    ? [{
        id: `default-${place.id}`,
        url: localImage,
        caption: place.name,
        isUserAdded: false,
      }]
    : []),
  ...(place.images ?? []),
];

const safeIndex = Math.min(
  activeIndex,
  Math.max(0, images.length - 1)
);

const current = images[safeIndex];

  const handleFileChange = async (file?: File) => {
    if (!file) return;
    setError('');
    setProcessing(true);
    try {
      const url = await compressImageFile(file);
      onAddImage(place.id, {
        id: `photo-${Date.now()}`,
        url,
        caption: captionInput.trim() || `${place.name} — added photo`,
        isUserAdded: true,
      });
      setActiveIndex(images.length);
      setCaptionInput('');
      setShowUpload(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to upload photo.');
    } finally {
      setProcessing(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = urlInput.trim();
    if (!trimmed) {
      setError('Please enter a valid image URL.');
      return;
    }
    try {
      const parsed = new URL(trimmed);
      if (!['http:', 'https:'].includes(parsed.protocol)) {
        setError('Image URL must start with http:// or https://');
        return;
      }
    } catch {
      setError('Please enter a valid web link for the photo.');
      return;
    }
    setError('');
    onAddImage(place.id, {
      id: `photo-${Date.now()}`,
      url: trimmed,
      caption: captionInput.trim() || `${place.name} — added photo`,
      isUserAdded: true,
    });
    setActiveIndex(images.length);
    setUrlInput('');
    setCaptionInput('');
    setShowUpload(false);
  };

  return (
    <article className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-medium text-[#1d4ed8] hover:text-[#1e40af] transition-colors"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Places
      </button>

      {/* Main header */}
      <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-[#1d4ed8]">{place.regionLabel}</p>
          <h1 className="mt-1 text-3xl sm:text-4xl font-bold tracking-tight text-[#0f172a]">
            {place.name}
          </h1>
        </div>
        <button
          type="button"
          onClick={() => {
            setShowUpload((prev) => !prev);
            setError('');
          }}
          className="inline-flex items-center gap-2 rounded-xl border border-[#bfdbfe] bg-[#eff6ff] px-4 py-2 text-xs font-semibold text-[#1d4ed8] hover:bg-[#dbeafe] transition-colors whitespace-nowrap shrink-0"
        >
          <ImagePlus className="h-4 w-4" aria-hidden="true" />
          {showUpload ? 'Cancel' : 'Add Photo'}
        </button>
      </div>

      {/* Add Photo Panel */}
      {showUpload && (
        <div className="mt-4 rounded-2xl border border-[#bfdbfe] bg-[#f4f7fb] p-5 space-y-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setMode('file');
                setError('');
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                mode === 'file'
                  ? 'bg-[#1d4ed8] text-white'
                  : 'bg-white border border-[#e2e8f0] text-[#475569]'
              }`}
            >
              Upload from device
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('url');
                setError('');
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                mode === 'url'
                  ? 'bg-[#1d4ed8] text-white'
                  : 'bg-white border border-[#e2e8f0] text-[#475569]'
              }`}
            >
              Paste image URL
            </button>
          </div>

          <input
            type="text"
            value={captionInput}
            onChange={(e) => setCaptionInput(e.target.value)}
            placeholder="Optional caption for your photo"
            className="w-full rounded-xl border border-[#cbd5e1] bg-white px-3.5 py-2 text-sm text-[#0f172a] placeholder:text-[#64748b] focus:border-[#1d4ed8] focus:outline-none"
          />

          {mode === 'file' ? (
            <div className="flex flex-wrap items-center gap-3">
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                id="place-photo-file"
                className="sr-only"
                onChange={(e) => handleFileChange(e.target.files?.[0])}
              />
              <label
                htmlFor="place-photo-file"
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#1d4ed8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1e40af] transition-colors"
              >
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                {processing ? 'Uploading...' : 'Choose image file'}
              </label>
              <span className="text-xs text-[#475569]">Saved locally in your browser.</span>
            </div>
          ) : (
            <form onSubmit={handleUrlSubmit} className="flex flex-col sm:flex-row gap-2">
              <input
                type="url"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="https://example.com/photo.jpg"
                className="flex-1 rounded-xl border border-[#cbd5e1] bg-white px-3.5 py-2 text-sm focus:border-[#1d4ed8] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-xl bg-[#1d4ed8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1e40af] whitespace-nowrap shrink-0"
              >
                Save Photo
              </button>
            </form>
          )}

          {error && (
            <p className="text-xs text-red-700" role="alert">
              {error}
            </p>
          )}
        </div>
      )}

      {/* Gallery */}
      <div className="mt-6 overflow-hidden rounded-3xl border border-[#e2e8f0] bg-[#f4f7fb]">
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          {current && (
            <img
              src={current.url}
              alt={current.caption}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          )}

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev - 1 + images.length) % images.length)}
                aria-label="Previous photo"
                className="absolute left-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#0f172a] shadow hover:bg-white transition-colors"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev + 1) % images.length)}
                aria-label="Next photo"
                className="absolute right-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#0f172a] shadow hover:bg-white transition-colors"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}

          {current && (
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-[#0f172a]/80 via-[#0f172a]/35 to-transparent p-5 text-white">
              <p className="text-xs sm:text-sm">{current.caption}</p>
              <div className="flex items-center gap-2 shrink-0">
                {images.length > 1 && (
                  <span className="text-xs tabular-nums text-white/85">
                    {safeIndex + 1} / {images.length}
                  </span>
                )}
                {current.isUserAdded && (
                  <button
                    type="button"
                    onClick={() => {
                      onRemoveImage(place.id, current.id);
                      setActiveIndex(0);
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-black/55 px-2.5 py-1 text-xs hover:bg-red-700/90 transition-colors"
                  >
                    <Trash2 className="h-3 w-3" aria-hidden="true" />
                    Remove
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Description */}
      <p className="mt-8 text-base leading-relaxed text-[#334155] max-w-[70ch]">
        {place.fullDescription}
      </p>

      {/* Time and Budget Cards */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-[#e2e8f0] bg-[#f4f7fb] p-6">
          <h2 className="flex items-center gap-2 text-base font-bold text-[#0f172a]">
            <Clock className="h-4 w-4 text-[#1d4ed8]" aria-hidden="true" />
            Best Time & Schedule
          </h2>
          <dl className="mt-4 divide-y divide-[#e2e8f0] text-sm">
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="text-[#475569]">Best season</dt>
              <dd className="font-semibold text-[#0f172a]">{place.bestTimeToVisit}</dd>
            </div>
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="text-[#475569]">Ideal duration</dt>
              <dd className="font-semibold text-[#0f172a]">{place.idealDuration}</dd>
            </div>
            <div className="flex justify-between gap-4 py-2.5">
              <dt className="text-[#475569]">Best hours</dt>
              <dd className="font-semibold text-[#0f172a] text-right">{place.bestTimeOfDay}</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-2xl border border-[#e2e8f0] bg-[#f4f7fb] p-6">
          <h2 className="text-base font-bold text-[#0f172a]">Estimated Budget (per person)</h2>
          <dl className="mt-4 divide-y divide-[#e2e8f0] text-sm">
            <div className="flex justify-between py-2.5">
              <dt className="text-[#475569]">Stay & entry</dt>
              <dd className="font-semibold text-[#0f172a] tabular-nums">
                {formatRupees(place.budget.stayAndEntry)}
              </dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-[#475569]">Local food</dt>
              <dd className="font-semibold text-[#0f172a] tabular-nums">
                {formatRupees(place.budget.food)}
              </dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-[#475569]">Tea & snacks</dt>
              <dd className="font-semibold text-[#0f172a] tabular-nums">
                {formatRupees(place.budget.teaAndSnacks)}
              </dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-[#475569]">Local transport</dt>
              <dd className="font-semibold text-[#0f172a] tabular-nums">
                {formatRupees(place.budget.localTransport)}
              </dd>
            </div>
            <div className="flex justify-between pt-3 font-bold text-[#1d4ed8]">
              <dt>Estimated starting total</dt>
              <dd className="tabular-nums">{formatRupees(place.budget.totalPerPerson)}</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Hidden Gems & Local Food */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-6">
          <h2 className="text-base font-bold text-[#0f172a]">Hidden Gems Nearby</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#334155]">
            {place.hiddenGems.map((gem) => (
              <li key={gem} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1d4ed8] shrink-0" aria-hidden="true" />
                <span>{gem}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-6">
          <h2 className="text-base font-bold text-[#0f172a]">Local Food to Try</h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#334155]">
            {place.localFood.map((dish) => (
              <li key={dish} className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1d4ed8] shrink-0" aria-hidden="true" />
                <span>{dish}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Best Tea & Coffee Spots */}
      <div className="mt-6 rounded-2xl border border-[#e2e8f0] bg-white p-6">
        <h2 className="flex items-center gap-2 text-base font-bold text-[#0f172a]">
          <Coffee className="h-4 w-4 text-[#1d4ed8]" aria-hidden="true" />
          Perfect Tea & Coffee Spots
        </h2>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {place.teaSpots.map((spot) => (
            <div key={spot.name} className="rounded-xl border border-[#e2e8f0] bg-[#f4f7fb] p-4">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-bold text-[#0f172a]">{spot.name}</h3>
                <span className="text-xs font-bold text-[#1d4ed8] tabular-nums shrink-0">
                  {formatRupees(spot.priceInr)}
                </span>
              </div>
              <p className="mt-1 text-xs font-medium text-[#334155]">{spot.specialty}</p>
              <p className="mt-1 text-xs text-[#64748b] tabular-nums">{spot.timing}</p>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
