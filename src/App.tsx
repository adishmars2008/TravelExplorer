import { useMemo, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { HomePage } from './components/HomePage';
import { Navbar } from './components/Navbar';
import { PlaceDetailPage } from './components/PlaceDetailPage';
import { PlacesPage } from './components/PlacesPage';
import { TipsPage } from './components/TipsPage';
import { PLACES } from './data/places';
import { PageRoute, Place, PlaceImage } from './types/place';
import { loadPlaceImages, PlaceImagesMap, savePlaceImages } from './utils/placeStorage';

export default function App() {
  const [page, setPage] = useState<PageRoute>('home');
  const [selectedPlaceId, setSelectedPlaceId] = useState<string | null>(null);
  const [addedImages, setAddedImages] = useState<PlaceImagesMap>(() => loadPlaceImages());
  const [notice, setNotice] = useState<string | null>(null);

  const placesWithImages = useMemo<Place[]>(() => {
    return PLACES.map((place) => {
      const extras = addedImages[place.id] || [];
      if (extras.length === 0) return place;
      return {
        ...place,
        images: [...place.images, ...extras],
      };
    });
  }, [addedImages]);

  const selectedPlace = useMemo(() => {
    return placesWithImages.find((p) => p.id === selectedPlaceId) || null;
  }, [placesWithImages, selectedPlaceId]);

  const showNotice = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => {
      setNotice((curr) => (curr === msg ? null : curr));
    }, 2800);
  };

  const navigate = (nextPage: PageRoute) => {
    setPage(nextPage);
    if (nextPage !== 'place-detail') {
      setSelectedPlaceId(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewPlace = (placeId: string) => {
    setSelectedPlaceId(placeId);
    setPage('place-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddImage = (placeId: string, image: PlaceImage) => {
    const updated: PlaceImagesMap = {
      ...addedImages,
      [placeId]: [...(addedImages[placeId] || []), image],
    };
    if (!savePlaceImages(updated)) {
      showNotice('Browser storage is full. Please remove an older photo first.');
      return;
    }
    setAddedImages(updated);
    showNotice('Photo added successfully.');
  };

  const handleRemoveImage = (placeId: string, imageId: string) => {
    const updated: PlaceImagesMap = {
      ...addedImages,
      [placeId]: (addedImages[placeId] || []).filter((img) => img.id !== imageId),
    };
    setAddedImages(updated);
    savePlaceImages(updated);
    showNotice('Photo removed.');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0f172a]">
      <Navbar currentPage={page} onNavigate={navigate} />

      <main className="flex-1">
        {page === 'home' && <HomePage onNavigate={navigate} />}

        {page === 'places' && (
          <PlacesPage places={placesWithImages} onViewPlace={handleViewPlace} />
        )}

        {page === 'place-detail' && selectedPlace && (
          <PlaceDetailPage
            place={selectedPlace}
            onBack={() => navigate('places')}
            onAddImage={handleAddImage}
            onRemoveImage={handleRemoveImage}
          />
        )}

        {page === 'tips' && <TipsPage />}

        {page === 'about' && <AboutPage onNavigate={navigate} />}

        {page === 'contact' && <ContactPage />}
      </main>

      <footer className="border-t border-[#e2e8f0] bg-[#f4f7fb]">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 py-6 text-xs text-[#475569]">
          <p className="font-medium text-[#0f172a]">
            Explore The World With Me · Kanyakumari, Ooty, Goa, Manali & Pondicherry
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <button type="button" onClick={() => navigate('home')} className="hover:text-[#1d4ed8]">
              Home
            </button>
            <button type="button" onClick={() => navigate('places')} className="hover:text-[#1d4ed8]">
              Places
            </button>
            <button type="button" onClick={() => navigate('tips')} className="hover:text-[#1d4ed8]">
              Tips
            </button>
            <button type="button" onClick={() => navigate('about')} className="hover:text-[#1d4ed8]">
              About Me
            </button>
            <button type="button" onClick={() => navigate('contact')} className="hover:text-[#1d4ed8]">
              Contact
            </button>
          </div>
        </div>
      </footer>

      {notice && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 rounded-xl bg-[#0f172a] px-4 py-2.5 text-xs font-medium text-white shadow-lg"
        >
          {notice}
        </div>
      )}
    </div>
  );
}
