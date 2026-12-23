import { useEffect, useRef, useState } from 'react';
import { Upload, X } from 'lucide-react';
import {
  ArtworkMotif,
  Destination,
  SpotCategory,
  TamilRegion,
} from '../types/destination';
import { compressImageFile } from '../utils/storage';

interface AddSpotModalProps {
  onClose: () => void;
  onCreateSpot: (spot: Destination) => void;
}

const REGIONS: TamilRegion[] = [
  'Hill Country',
  'Coast & Delta',
  'Temple Heartland',
  'Chettinad & South',
  'Chennai & North',
];

const MOTIF_BY_CATEGORY: Record<SpotCategory, ArtworkMotif> = {
  'hidden-gem': 'mountain-contour',
  'local-food': 'tile-geometry',
  'tea-spot': 'brass-tumbler',
};

export function AddSpotModal({ onClose, onCreateSpot }: AddSpotModalProps) {
  const [name, setName] = useState('');
  const [district, setDistrict] = useState('');
  const [region, setRegion] = useState<TamilRegion>('Hill Country');
  const [category, setCategory] = useState<SpotCategory>('hidden-gem');
  const [summary, setSummary] = useState('');
  const [bestTimeOfDay, setBestTimeOfDay] = useState('6:30 AM – 9:30 AM');
  const [visitingHours, setVisitingHours] = useState('Open daily');
  const [bestSeason, setBestSeason] = useState('Oct – Mar');
  const [durationHours, setDurationHours] = useState('3');
  const [entryFee, setEntryFee] = useState('0');
  const [foodBudget, setFoodBudget] = useState('250');
  const [teaBudget, setTeaBudget] = useState('80');
  const [transportBudget, setTransportBudget] = useState('300');
  const [teaSpotName, setTeaSpotName] = useState('');
  const [teaSpecialty, setTeaSpecialty] = useState('Strong filter coffee & hot vadai');
  const [teaPrice, setTeaPrice] = useState('40');
  const [foodDish, setFoodDish] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [uploadedPreview, setUploadedPreview] = useState('');
  const [error, setError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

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

  const handleFilePick = async (file?: File) => {
    if (!file) return;
    setError('');
    setIsProcessing(true);
    try {
      const dataUrl = await compressImageFile(file);
      setUploadedPreview(dataUrl);
      setImageUrl('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to process image.');
    } finally {
      setIsProcessing(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !district.trim() || !summary.trim()) {
      setError('Please enter the place name, district, and a short summary.');
      return;
    }

    const finalImage = uploadedPreview || imageUrl.trim();
    if (imageUrl.trim() && !uploadedPreview) {
      try {
        const parsed = new URL(imageUrl.trim());
        if (!['http:', 'https:'].includes(parsed.protocol)) {
          setError('Image URL must start with http:// or https://');
          return;
        }
      } catch {
        setError('Please provide a valid image URL or upload a file.');
        return;
      }
    }

    const entry = Math.max(0, Number(entryFee) || 0);
    const food = Math.max(0, Number(foodBudget) || 0);
    const teaAndSnacks = Math.max(0, Number(teaBudget) || 0);
    const localTransport = Math.max(0, Number(transportBudget) || 0);
    const hours = Math.max(0.5, Number(durationHours) || 2);

    const spot: Destination = {
      id: `custom-${Date.now()}`,
      name: name.trim(),
      district: district.trim(),
      region,
      category,
      summary: summary.trim(),
      description: summary.trim(),
      bestTimeOfDay: bestTimeOfDay.trim() || 'Morning',
      visitingHours: visitingHours.trim() || 'Open daily',
      bestSeason: bestSeason.trim() || 'Oct – Mar',
      durationHours: hours,
      durationLabel: `${hours} hrs`,
      crowdTip: 'Added by you — check local timings before heading out.',
      budget: {
        entry,
        food,
        teaAndSnacks,
        localTransport,
        totalPerPerson: entry + food + teaAndSnacks + localTransport,
      },
      localFoodHighlights: foodDish.trim()
        ? [foodDish.trim()]
        : ['Local tiffin & filter coffee nearby'],
      teaSpots: [
        {
          name: teaSpotName.trim() || `${district.trim()} Corner Tea Stall`,
          specialty: teaSpecialty.trim() || 'Strong milk tea & crisp bajji',
          timing: bestTimeOfDay.trim() || '6:30 AM – 7:00 PM',
          priceInr: Math.max(10, Number(teaPrice) || 40),
          note: 'Paired tea and tiffin stop added with this place.',
        },
      ],
      images: finalImage
        ? [
            {
              id: `custom-img-${Date.now()}`,
              url: finalImage,
              caption: `${name.trim()} in ${district.trim()}`,
              isUserAdded: true,
              addedAt: new Date().toISOString(),
            },
          ]
        : [],
      motif: MOTIF_BY_CATEGORY[category],
      coordinatesLabel: 'Tamil Nadu',
      isCustom: true,
    };

    onCreateSpot(spot);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-spot-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#e4e7ea] px-6 py-4 shrink-0">
          <h2 id="add-spot-title" className="font-display text-xl font-semibold text-[#111518]">
            Add a Tamil Nadu spot
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close add spot form"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#e4e7ea] text-[#556068] hover:text-[#111518] transition-colors"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="overflow-y-auto p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="spot-name" className="block text-xs font-medium text-[#111518] mb-1">
                Place name *
              </label>
              <input
                id="spot-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Yelagiri Cloud Ridge"
                className="w-full rounded-lg border border-[#d6dce0] px-3 py-2 text-sm focus:border-[#0e4d45] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="spot-district" className="block text-xs font-medium text-[#111518] mb-1">
                District *
              </label>
              <input
                id="spot-district"
                type="text"
                required
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                placeholder="e.g. Tirupattur"
                className="w-full rounded-lg border border-[#d6dce0] px-3 py-2 text-sm focus:border-[#0e4d45] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="spot-category" className="block text-xs font-medium text-[#111518] mb-1">
                Category
              </label>
              <select
                id="spot-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as SpotCategory)}
                className="w-full rounded-lg border border-[#d6dce0] bg-white px-3 py-2 text-sm focus:border-[#0e4d45] focus:outline-none"
              >
                <option value="hidden-gem">Hidden Gem</option>
                <option value="local-food">Local Food</option>
                <option value="tea-spot">Tea & Tiffin</option>
              </select>
            </div>
            <div>
              <label htmlFor="spot-region" className="block text-xs font-medium text-[#111518] mb-1">
                Region
              </label>
              <select
                id="spot-region"
                value={region}
                onChange={(e) => setRegion(e.target.value as TamilRegion)}
                className="w-full rounded-lg border border-[#d6dce0] bg-white px-3 py-2 text-sm focus:border-[#0e4d45] focus:outline-none"
              >
                {REGIONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="spot-summary" className="block text-xs font-medium text-[#111518] mb-1">
              What makes it special *
            </label>
            <textarea
              id="spot-summary"
              rows={2}
              required
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Quiet hilltop viewpoint with pine forests and morning fog..."
              className="w-full rounded-lg border border-[#d6dce0] px-3 py-2 text-sm focus:border-[#0e4d45] focus:outline-none"
            />
          </div>

          <div className="border-t border-[#e4e7ea] pt-4">
            <h3 className="text-xs font-semibold text-[#111518] mb-3">Timing</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label htmlFor="spot-best-time" className="block text-[11px] text-[#556068] mb-1">
                  Best hours
                </label>
                <input
                  id="spot-best-time"
                  type="text"
                  value={bestTimeOfDay}
                  onChange={(e) => setBestTimeOfDay(e.target.value)}
                  className="w-full rounded-lg border border-[#d6dce0] px-2.5 py-2 text-xs focus:border-[#0e4d45] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="spot-hours" className="block text-[11px] text-[#556068] mb-1">
                  Open hours
                </label>
                <input
                  id="spot-hours"
                  type="text"
                  value={visitingHours}
                  onChange={(e) => setVisitingHours(e.target.value)}
                  className="w-full rounded-lg border border-[#d6dce0] px-2.5 py-2 text-xs focus:border-[#0e4d45] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="spot-season" className="block text-[11px] text-[#556068] mb-1">
                  Best season
                </label>
                <input
                  id="spot-season"
                  type="text"
                  value={bestSeason}
                  onChange={(e) => setBestSeason(e.target.value)}
                  className="w-full rounded-lg border border-[#d6dce0] px-2.5 py-2 text-xs focus:border-[#0e4d45] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="spot-duration" className="block text-[11px] text-[#556068] mb-1">
                  Duration (hrs)
                </label>
                <input
                  id="spot-duration"
                  type="number"
                  min="0.5"
                  step="0.5"
                  value={durationHours}
                  onChange={(e) => setDurationHours(e.target.value)}
                  className="w-full rounded-lg border border-[#d6dce0] px-2.5 py-2 text-xs tabular-nums focus:border-[#0e4d45] focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="border-t border-[#e4e7ea] pt-4">
            <h3 className="text-xs font-semibold text-[#111518] mb-3">
              Budget per person (₹ INR)
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label htmlFor="budget-entry" className="block text-[11px] text-[#556068] mb-1">
                  Entry
                </label>
                <input
                  id="budget-entry"
                  type="number"
                  min="0"
                  value={entryFee}
                  onChange={(e) => setEntryFee(e.target.value)}
                  className="w-full rounded-lg border border-[#d6dce0] px-2.5 py-2 text-xs tabular-nums focus:border-[#0e4d45] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="budget-food" className="block text-[11px] text-[#556068] mb-1">
                  Food
                </label>
                <input
                  id="budget-food"
                  type="number"
                  min="0"
                  value={foodBudget}
                  onChange={(e) => setFoodBudget(e.target.value)}
                  className="w-full rounded-lg border border-[#d6dce0] px-2.5 py-2 text-xs tabular-nums focus:border-[#0e4d45] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="budget-tea" className="block text-[11px] text-[#556068] mb-1">
                  Tea & snacks
                </label>
                <input
                  id="budget-tea"
                  type="number"
                  min="0"
                  value={teaBudget}
                  onChange={(e) => setTeaBudget(e.target.value)}
                  className="w-full rounded-lg border border-[#d6dce0] px-2.5 py-2 text-xs tabular-nums focus:border-[#0e4d45] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="budget-transport" className="block text-[11px] text-[#556068] mb-1">
                  Transport
                </label>
                <input
                  id="budget-transport"
                  type="number"
                  min="0"
                  value={transportBudget}
                  onChange={(e) => setTransportBudget(e.target.value)}
                  className="w-full rounded-lg border border-[#d6dce0] px-2.5 py-2 text-xs tabular-nums focus:border-[#0e4d45] focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="border-t border-[#e4e7ea] pt-4">
            <h3 className="text-xs font-semibold text-[#111518] mb-3">
              Paired Tea Spot & Dish
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label htmlFor="tea-name" className="block text-[11px] text-[#556068] mb-1">
                  Tea / filter coffee shop name
                </label>
                <input
                  id="tea-name"
                  type="text"
                  value={teaSpotName}
                  onChange={(e) => setTeaSpotName(e.target.value)}
                  placeholder="e.g. Lake Road Cardamom Tea Hut"
                  className="w-full rounded-lg border border-[#d6dce0] px-2.5 py-2 text-xs focus:border-[#0e4d45] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="tea-price" className="block text-[11px] text-[#556068] mb-1">
                  Price (₹)
                </label>
                <input
                  id="tea-price"
                  type="number"
                  min="0"
                  value={teaPrice}
                  onChange={(e) => setTeaPrice(e.target.value)}
                  className="w-full rounded-lg border border-[#d6dce0] px-2.5 py-2 text-xs tabular-nums focus:border-[#0e4d45] focus:outline-none"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
              <div>
                <label htmlFor="tea-specialty" className="block text-[11px] text-[#556068] mb-1">
                  Signature drink / snack
                </label>
                <input
                  id="tea-specialty"
                  type="text"
                  value={teaSpecialty}
                  onChange={(e) => setTeaSpecialty(e.target.value)}
                  className="w-full rounded-lg border border-[#d6dce0] px-2.5 py-2 text-xs focus:border-[#0e4d45] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="food-dish" className="block text-[11px] text-[#556068] mb-1">
                  Must-try local dish
                </label>
                <input
                  id="food-dish"
                  type="text"
                  value={foodDish}
                  onChange={(e) => setFoodDish(e.target.value)}
                  placeholder="e.g. Hot milagu vadai & pongal"
                  className="w-full rounded-lg border border-[#d6dce0] px-2.5 py-2 text-xs focus:border-[#0e4d45] focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="border-t border-[#e4e7ea] pt-4">
            <h3 className="text-xs font-semibold text-[#111518] mb-3">
              Destination photo (optional)
            </h3>
            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                id="new-spot-photo"
                className="sr-only"
                onChange={(e) => handleFilePick(e.target.files?.[0])}
              />
              <label
                htmlFor="new-spot-photo"
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#d6dce0] px-3.5 py-2 text-xs font-medium text-[#111518] hover:border-[#0e4d45] transition-colors whitespace-nowrap shrink-0"
              >
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                {isProcessing ? 'Processing...' : 'Upload file'}
              </label>
              <span className="text-xs text-[#556068]">or</span>
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => {
                  setImageUrl(e.target.value);
                  setUploadedPreview('');
                }}
                placeholder="Paste image URL (https://...)"
                className="flex-1 w-full rounded-lg border border-[#d6dce0] px-3 py-2 text-xs focus:border-[#0e4d45] focus:outline-none"
              />
            </div>

            {uploadedPreview && (
              <div className="mt-3 relative h-32 w-48 overflow-hidden rounded-lg border border-[#e4e7ea]">
                <img src={uploadedPreview} alt="Upload preview" className="h-full w-full object-cover" />
                <button
                  type="button"
                  onClick={() => setUploadedPreview('')}
                  className="absolute top-1.5 right-1.5 rounded-full bg-black/70 p-1 text-white"
                  aria-label="Remove preview photo"
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          {error && (
            <p className="text-xs text-red-700" role="alert">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-3 border-t border-[#e4e7ea] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[#e4e7ea] px-4 py-2 text-sm font-medium text-[#4b555c] hover:text-[#111518] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[#0e4d45] px-5 py-2 text-sm font-medium text-white hover:bg-[#0a3c36] transition-colors"
            >
              Save spot
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
