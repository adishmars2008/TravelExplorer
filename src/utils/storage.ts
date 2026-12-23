import { Destination, DestinationImage } from '../types/destination';

const STORAGE_KEYS = {
  SAVED_IDS: 'nilam_saved_trip_ids_v1',
  CUSTOM_SPOTS: 'nilam_custom_spots_v1',
  ADDED_IMAGES: 'nilam_added_images_v1',
};

export function loadSavedIds(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SAVED_IDS);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function saveSavedIds(ids: string[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.SAVED_IDS, JSON.stringify(ids));
  } catch {
    // ignore storage quota errors gracefully
  }
}

export function loadCustomSpots(): Destination[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_SPOTS);
    return raw ? (JSON.parse(raw) as Destination[]) : [];
  } catch {
    return [];
  }
}

export function saveCustomSpots(spots: Destination[]): boolean {
  try {
    localStorage.setItem(STORAGE_KEYS.CUSTOM_SPOTS, JSON.stringify(spots));
    return true;
  } catch {
    return false;
  }
}

export type AddedImagesMap = Record<string, DestinationImage[]>;

export function loadAddedImages(): AddedImagesMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ADDED_IMAGES);
    return raw ? (JSON.parse(raw) as AddedImagesMap) : {};
  } catch {
    return {};
  }
}

export function saveAddedImages(map: AddedImagesMap): boolean {
  try {
    localStorage.setItem(STORAGE_KEYS.ADDED_IMAGES, JSON.stringify(map));
    return true;
  } catch {
    return false;
  }
}

/**
 * Resizes and compresses a local image file into a clean JPEG data URL
 * so user-uploaded destination photos persist reliably in localStorage.
 */
export function compressImageFile(file: File, maxDimension = 1100, quality = 0.78): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Please select a valid image file (JPG, PNG, or WebP).'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read the selected image.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Could not decode the selected image.'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width >= height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Image processing is not supported in this browser.'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}
