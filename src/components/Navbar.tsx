import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageRoute } from '../types/place';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const NAV_ITEMS: Array<{ id: PageRoute; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'places', label: 'Places' },
  { id: 'tips', label: 'Tips' },
  { id: 'about', label: 'About Me' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isNavActive = (id: PageRoute) => {
    if (id === 'places' && currentPage === 'place-detail') return true;
    return currentPage === id;
  };

  const handleSelect = (id: PageRoute) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#e2e8f0] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="text-base sm:text-lg font-bold tracking-tight text-[#0f172a] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8] rounded-sm"
        >
          Explore The World With Me
        </button>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'text-[#1d4ed8] underline decoration-2 decoration-[#1d4ed8] underline-offset-8'
                    : 'text-[#475569] hover:text-[#1d4ed8]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action (desktop) / menu button (mobile) */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('places')}
            className="hidden md:inline-flex items-center rounded-xl bg-[#1d4ed8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1e40af] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d4ed8]"
          >
            Explore Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden flex h-10 w-10 items-center justify-center rounded-xl border border-[#e2e8f0] text-[#0f172a] hover:bg-[#f4f7fb] transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation dropdown */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#e2e8f0] bg-white px-4 py-3 space-y-1 shadow-sm"
        >
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`block w-full rounded-xl px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#eff6ff] text-[#1d4ed8]'
                    : 'text-[#334155] hover:bg-[#f4f7fb]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
