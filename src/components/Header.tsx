import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {STUDIO_INFO} from '../data/studioData';

interface HeaderProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  {label: 'Services', href: '#services'},
  {label: 'Portfolio', href: '#portfolio'},
  {label: 'Organic Craft', href: '#craft'},
  {label: 'Visit Studio', href: '#visit'},
];

export function Header({onBookClick}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handleBook = () => {
    setMobileOpen(false);
    onBookClick();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#D8B25E]/18 bg-[#041B15]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-semibold italic tracking-wide text-[#E8CA82] whitespace-nowrap shrink-0 transition-colors hover:text-[#F4ECD8]"
        >
          {STUDIO_INFO.name}
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-normal text-[#BEB59D]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#E8CA82] after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-[#D8B25E] after:transition-transform after:duration-150 hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleBook}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#D8B25E] px-4 py-2 text-sm font-medium text-[#041B15] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E8CA82] cursor-pointer"
          >
            Book Appointment
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#D8B25E]/25 text-[#E8CA82] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#D8B25E]/15 bg-[#041B15] px-6 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="py-2 text-sm text-[#F4ECD8] transition-colors hover:text-[#E8CA82]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleBook}
              className="mt-2 w-full rounded-md bg-[#D8B25E] px-4 py-2.5 text-sm font-medium text-[#041B15] transition-colors hover:bg-[#E8CA82] cursor-pointer"
            >
              Book Appointment
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
