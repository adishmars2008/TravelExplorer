import { useEffect, useRef, useState } from 'react';
import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Clock,
  Coffee,
  ImagePlus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { Destination, DestinationImage } from '../types/destination';
import { compressImageFile, formatInr } from '../utils/storage';
import { ImageWithFallback } from './ImageWithFallback';

interface DestinationDetailModalProps {
  destination: Destination;
  isSaved: boolean;
  onClose: () => void;
  onToggleSave: (id: string) => void;
  onAddImage: (destinationId: string, image: DestinationImage) => void;
  onRemoveImage: (destinationId: string, imageId: string) => void;
  onDeleteCustomSpot?: (destinationId: string) => void;
}

const CATEGORY_LABELS: Record<Destination['category'], string> = {
  'hidden-gem': 'Hidden Gem',
  'local-food': 'Local Food',
  'tea-spot': 'Tea & Tiffin',
};

export function DestinationDetailModal({
  destination,
  isSaved,
  onClose,
  onToggleSave,
  onAddImage,
  onRemoveImage,
  onDeleteCustomSpot,
}: DestinationDetailModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showPhotoForm, setShowPhotoForm] = useState(false);
  const [uploadMode, setUploadMode] = useState<'file' | 'url'>('file');
  const [urlInput, setUrlInput] = useState('');
  const [captionInput, setCaptionInput] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const images = destination.images;
  const safeIndex = images.length > 0 ? Math.min(activeIndex, images.length - 1) : 0;
  const currentImage = images[safeIndex];

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && images.length > 1) {
        setActiveIndex((prev) => (prev + 1) % images.length);
      }
      if (e.key === 'ArrowLeft' && images.length > 1) {
        setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, images.length]);

  const handleFileChange = async (file?: File) => {
    if (!file) return;
    setUploadError('');
    setIsProcessing(true);
    try {
      const compressedUrl = await compressImageFile(file);
      const newImage: DestinationImage = {
        id: `user-${Date.now()}`,
        url: compressedUrl,
        caption: captionInput.trim() || `${destination.name} — traveler photo`,
        isUserAdded: true,
        addedAt: new Date().toISOString(),
      };
      onAddImage(destination.id, newImage);
      setActiveIndex(images.length);
      setCaptionInput('');
      setShowPhotoForm(false);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Unable to add this image.');
    } finally {
      setIsProcessing(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleUrlSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = urlInput.trim();
    if (!trimmed) {
      setUploadError('Please enter a valid image URL.');
      return;
    }
    try {
      const parsed = new URL(trimmed);
      if (!['http:', 'https:'].includes(parsed.protocol)) {
        setUploadError('Image URL must start with http:// or https://');
        return;
      }
    } catch {
      setUploadError('Please enter a valid web address for the image.');
      return;
    }
    setUploadError('');
    const newImage: DestinationImage = {
      id: `user-${Date.now()}`,
      url: trimmed,
      caption: captionInput.trim() || `${destination.name} — added photo`,
      isUserAdded: true,
      addedAt: new Date().toISOString(),
    };
    onAddImage(destination.id, newImage);
    setActiveIndex(images.length);
    setUrlInput('');
    setCaptionInput('');
    setShowPhotoForm(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#e4e7ea] px-6 py-4 shrink-0">
          <p className="text-xs text-[#556068] truncate">
            <span>{CATEGORY_LABELS[destination.category]}</span>
            <span aria-hidden="true" className="mx-1.5">·</span>
            <span>{destination.region}</span>
            <span aria-hidden="true" className="mx-1.5">·</span>
            <span>{destination.district} District</span>
          </p>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleSave(destination.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e4d45] ${
                isSaved
                  ? 'border-[#0e4d45] bg-[#0e4d45] text-white'
                  : 'border-[#e4e7ea] text-[#111518] hover:border-[#0e4d45]'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" fill={isSaved ? 'currentColor' : 'none'} aria-hidden="true" />
              {isSaved ? 'Saved' : 'Save spot'}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close destination details"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#e4e7ea] text-[#556068] hover:text-[#111518] hover:border-[#c8cfd5] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0e4d45]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto flex-1">
          {/* Media gallery */}
          <div className="bg-[#f5f6f7] border-b border-[#e4e7ea]">
            <div className="relative aspect-[16/9] max-h-[380px] w-full overflow-hidden">
              <ImageWithFallback
                src={currentImage?.url}
                alt={currentImage?.caption || `${destination.name} in ${destination.district}`}
                motif={destination.motif}
                district={destination.district}
                tamilName={destination.tamilName}
              />

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((prev) => (prev - 1 + images.length) % images.length)}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#111518] shadow-sm hover:bg-white transition-colors"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((prev) => (prev + 1) % images.length)}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#111518] shadow-sm hover:bg-white transition-colors"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}

              {currentImage && (
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-6 py-4 text-white">
                  <p className="text-xs leading-snug max-w-xl">
                    {currentImage.caption}
                    {currentImage.isUserAdded && (
                      <span className="ml-2 text-white/75">· Added by you</span>
                    )}
                  </p>
                  <div className="flex items-center gap-2 shrink-0">
                    {images.length > 1 && (
                      <span className="text-xs tabular-nums text-white/85">
                        {safeIndex + 1} / {images.length}
                      </span>
                    )}
                    {currentImage.isUserAdded && (
                      <button
                        type="button"
                        onClick={() => {
                          onRemoveImage(destination.id, currentImage.id);
                          setActiveIndex(0);
                        }}
                        aria-label="Delete added photo"
                        className="inline-flex items-center gap-1 rounded-md bg-black/55 px-2.5 py-1 text-xs text-white hover:bg-red-700/90 transition-colors"
                      >
                        <Trash2 className="h-3 w-3" aria-hidden="true" />
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-3 bg-white">
              <div className="flex items-center gap-2 overflow-x-auto">
                {images.map((img, idx) => (
                  <button
                    key={img.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View photo ${idx + 1}`}
                    className={`h-11 w-14 shrink-0 overflow-hidden rounded-md border-2 transition-colors ${
                      idx === safeIndex ? 'border-[#0e4d45]' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img.url}
                      alt={img.caption}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
                {images.length === 0 && (
                  <p className="text-xs text-[#556068]">No photos yet for this spot.</p>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  setShowPhotoForm((prev) => !prev);
                  setUploadError('');
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#e4e7ea] px-3 py-1.5 text-xs font-medium text-[#0e4d45] hover:border-[#0e4d45] hover:bg-[#eef5f4] transition-colors whitespace-nowrap shrink-0"
              >
                <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                {showPhotoForm ? 'Cancel upload' : 'Add photo'}
              </button>
            </div>

            {showPhotoForm && (
              <div className="border-t border-[#e4e7ea] bg-[#f8faf9] px-6 py-4">
                <div className="flex items-center gap-2 mb-3">
                  <button
                    type="button"
                    onClick={() => {
                      setUploadMode('file');
                      setUploadError('');
                    }}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                      uploadMode === 'file'
                        ? 'bg-[#0e4d45] text-white'
                        : 'bg-white border border-[#e4e7ea] text-[#4b555c] hover:text-[#111518]'
                    }`}
                  >
                    Upload from device
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setUploadMode('url');
                      setUploadError('');
                    }}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                      uploadMode === 'url'
                        ? 'bg-[#0e4d45] text-white'
                        : 'bg-white border border-[#e4e7ea] text-[#4b555c] hover:text-[#111518]'
                    }`}
                  >
                    Paste image URL
                  </button>
                </div>

                <div className="mb-3">
                  <label htmlFor="photo-caption" className="block text-xs font-medium text-[#111518] mb-1">
                    Caption (optional)
                  </label>
                  <input
                    id="photo-caption"
                    type="text"
                    value={captionInput}
                    onChange={(e) => setCaptionInput(e.target.value)}
                    placeholder="e.g. Early morning tea stop overlooking the valley"
                    className="w-full rounded-lg border border-[#d6dce0] bg-white px-3 py-2 text-sm text-[#111518] placeholder:text-[#7c8790] focus:border-[#0e4d45] focus:outline-none"
                  />
                </div>

                {uploadMode === 'file' ? (
                  <div className="flex flex-wrap items-center gap-3">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileChange(e.target.files?.[0])}
                      className="sr-only"
                      id="destination-file-upload"
                    />
                    <label
                      htmlFor="destination-file-upload"
                      className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#0e4d45] px-4 py-2 text-xs font-medium text-white hover:bg-[#0a3c36] transition-colors"
                    >
                      <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                      {isProcessing ? 'Processing photo...' : 'Choose image file'}
                    </label>
                    <span className="text-xs text-[#556068]">
                      JPG, PNG, or WebP. Stored locally in your browser.
                    </span>
                  </div>
                ) : (
                  <form onSubmit={handleUrlSubmit} className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="url"
                      value={urlInput}
                      onChange={(e) => setUrlInput(e.target.value)}
                      placeholder="https://example.com/tamil-nadu-photo.jpg"
                      className="flex-1 rounded-lg border border-[#d6dce0] bg-white px-3 py-2 text-sm text-[#111518] placeholder:text-[#7c8790] focus:border-[#0e4d45] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="rounded-lg bg-[#0e4d45] px-4 py-2 text-xs font-medium text-white hover:bg-[#0a3c36] transition-colors whitespace-nowrap shrink-0"
                    >
                      Add image
                    </button>
                  </form>
                )}

                {uploadError && (
                  <p className="mt-2 text-xs text-red-700" role="alert">
                    {uploadError}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Content body */}
          <div className="p-6 sm:p-8 space-y-8">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2
                  id="detail-modal-title"
                  className="font-display text-2xl sm:text-3xl font-semibold text-[#111518]"
                >
                  {destination.name}
                </h2>
                {destination.tamilName && (
                  <span className="text-base text-[#0e4d45] font-medium">
                    {destination.tamilName}
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-[#556068] tabular-nums">
                {destination.district}, Tamil Nadu · {destination.coordinatesLabel}
              </p>
              <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#343e45] max-w-[68ch]">
                {destination.description}
              </p>
            </div>

            {/* Time and Budget two-column split */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-[#e4e7ea] pt-6">
              <div>
                <h3 className="flex items-center gap-2 text-sm font-semibold text-[#111518]">
                  <Clock className="h-4 w-4 text-[#0e4d45]" aria-hidden="true" />
                  Timing & Season
                </h3>
                <dl className="mt-3 divide-y divide-[#eef0f2] text-sm">
                  <div className="flex justify-between gap-4 py-2">
                    <dt className="text-[#556068]">Best time of day</dt>
                    <dd className="font-medium text-[#111518] text-right tabular-nums">
                      {destination.bestTimeOfDay}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2">
                    <dt className="text-[#556068]">Visiting hours</dt>
                    <dd className="font-medium text-[#111518] text-right">
                      {destination.visitingHours}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2">
                    <dt className="text-[#556068]">Recommended stay</dt>
                    <dd className="font-medium text-[#111518] tabular-nums">
                      {destination.durationLabel}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-2">
                    <dt className="text-[#556068]">Best season</dt>
                    <dd className="font-medium text-[#111518]">{destination.bestSeason}</dd>
                  </div>
                </dl>
                <p className="mt-3 text-xs leading-relaxed text-[#4b555c]">
                  <span className="font-medium text-[#111518]">Timing tip:</span>{' '}
                  {destination.crowdTip}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-[#111518]">
                  Estimated Budget (per person)
                </h3>
                <dl className="mt-3 divide-y divide-[#eef0f2] text-sm">
                  <div className="flex justify-between py-2">
                    <dt className="text-[#556068]">Entry / tickets</dt>
                    <dd className="font-medium text-[#111518] tabular-nums">
                      {destination.budget.entry === 0 ? 'Free' : formatInr(destination.budget.entry)}
                    </dd>
                  </div>
                  <div className="flex justify-between py-2">
                    <dt className="text-[#556068]">Local meals</dt>
                    <dd className="font-medium text-[#111518] tabular-nums">
                      {formatInr(destination.budget.food)}
                    </dd>
                  </div>
                  <div className="flex justify-between py-2">
                    <dt className="text-[#556068]">Tea & snacks</dt>
                    <dd className="font-medium text-[#111518] tabular-nums">
                      {formatInr(destination.budget.teaAndSnacks)}
                    </dd>
                  </div>
                  <div className="flex justify-between py-2">
                    <dt className="text-[#556068]">Local transport</dt>
                    <dd className="font-medium text-[#111518] tabular-nums">
                      {formatInr(destination.budget.localTransport)}
                    </dd>
                  </div>
                  <div className="flex justify-between pt-3 font-semibold text-[#111518]">
                    <dt>Total estimate</dt>
                    <dd className="text-[#0e4d45] tabular-nums">
                      {formatInr(destination.budget.totalPerPerson)}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Perfect Tea & Tiffin Spots */}
            <div className="border-t border-[#e4e7ea] pt-6">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-[#111518]">
                <Coffee className="h-4 w-4 text-[#0e4d45]" aria-hidden="true" />
                Perfect Tea & Tiffin Spots Nearby
              </h3>
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                {destination.teaSpots.map((spot) => (
                  <div
                    key={spot.name}
                    className="rounded-xl border border-[#e4e7ea] bg-[#fafbfb] p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h4 className="font-medium text-sm text-[#111518]">{spot.name}</h4>
                      <span className="text-xs font-semibold text-[#0e4d45] tabular-nums shrink-0">
                        {formatInr(spot.priceInr)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-[#343e45]">{spot.specialty}</p>
                    <p className="mt-1 text-xs text-[#556068] tabular-nums">{spot.timing}</p>
                    <p className="mt-2 text-xs leading-relaxed text-[#4b555c]">{spot.note}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Local food highlights */}
            <div className="border-t border-[#e4e7ea] pt-6">
              <h3 className="text-sm font-semibold text-[#111518]">Local Food Highlights</h3>
              <ul className="mt-3 space-y-2 text-sm text-[#343e45]">
                {destination.localFoodHighlights.map((dish) => (
                  <li key={dish} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1 w-1 rounded-full bg-[#0e4d45] shrink-0" aria-hidden="true" />
                    <span>{dish}</span>
                  </li>
                ))}
              </ul>
            </div>

            {destination.isCustom && onDeleteCustomSpot && (
              <div className="border-t border-[#e4e7ea] pt-5 flex justify-end">
                <button
                  type="button"
                  onClick={() => onDeleteCustomSpot(destination.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 px-3.5 py-2 text-xs font-medium text-red-700 hover:bg-red-50 transition-colors"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Delete custom spot
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
