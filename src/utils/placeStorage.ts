import { PlaceImage } from '../types/place';

const STORAGE_KEY = 'etwwm_place_images_v2';

export type PlaceImagesMap = Record<string, PlaceImage[]>;

export function loadPlaceImages(): PlaceImagesMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as PlaceImagesMap) : {};
  } catch {
    return {};
  }
}

export function savePlaceImages(map: PlaceImagesMap): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
    return true;
  } catch {
    return false;
  }
}

export function formatRupees(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
