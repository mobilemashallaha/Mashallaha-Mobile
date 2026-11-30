import {ExternalLink} from 'lucide-react';
import {STUDIO_INFO} from '../data/studioData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#D8B25E]/20 bg-[#03130F] py-12">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="font-display text-2xl font-semibold italic text-[#E8CA82]">
              {STUDIO_INFO.name}
            </p>
            <p className="mt-1 text-xs text-[#BEB59D]">
              {STUDIO_INFO.fullAddress}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 text-xs text-[#BEB59D]"
          >
            <a href="#services" className="transition-colors hover:text-[#E8CA82]">
              Services
            </a>
            <a href="#portfolio" className="transition-colors hover:text-[#E8CA82]">
              Portfolio
            </a>
            <a href="#craft" className="transition-colors hover:text-[#E8CA82]">
              Organic Craft
            </a>
            <a href="#visit" className="transition-colors hover:text-[#E8CA82]">
              Book Appointment
            </a>
            <a
              href={STUDIO_INFO.mapsShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#E8CA82] transition-colors hover:text-[#F4ECD8]"
            >
              <span>Google Maps</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-3 border-t border-[#D8B25E]/15 pt-6 text-xs text-[#BEB59D] sm:flex-row sm:items-center">
          <p className="tabular-nums">
            &copy; {year} {STUDIO_INFO.name}. All rights reserved.
          </p>
          <p>The Art of Elegance · Exquisite Organic Henna Artistry</p>
        </div>
      </div>
    </footer>
  );
}
