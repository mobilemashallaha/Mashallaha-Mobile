import {ArrowRight, MapPin} from 'lucide-react';
import {HERO_IMAGE, PROOF_METRICS, STUDIO_INFO} from '../data/studioData';
import {HennaImage} from './HennaImage';

interface HeroProps {
  onBookBridal: () => void;
}

export function Hero({onBookBridal}: HeroProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#D8B25E]/15 bg-[radial-gradient(ellipse_at_top_right,_rgba(16,74,58,0.55)_0%,_rgba(4,27,21,1)_62%)]"
    >
      {/* Subtle botanical filigree border flourish */}
      <div className="mx-auto max-w-[1200px] px-6 pt-12 pb-14 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Typographic Hierarchy */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <div className="mb-5 flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#D8B25E]">
              <span>Guru Ram Das Colony</span>
              <span aria-hidden="true">·</span>
              <span>Batala, Punjab</span>
            </div>

            <h1 className="font-display text-[clamp(2.75rem,4.5vw,4.35rem)] font-semibold italic leading-[1.06] text-[#E8CA82] text-balance">
              {STUDIO_INFO.taglineScript}
            </h1>

            <p className="mt-3 text-lg font-light tracking-[0.14em] uppercase text-[#F4ECD8] sm:text-xl">
              {STUDIO_INFO.taglineSub}
            </p>

            {/* Hairline gold ornamental divider */}
            <div className="my-6 flex items-center gap-3" aria-hidden="true">
              <span className="h-px w-14 bg-[#D8B25E]/60" />
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-[#D8B25E]">
                <path
                  d="M8 1L9.8 6.2L15 8L9.8 9.8L8 15L6.2 9.8L1 8L6.2 6.2L8 1Z"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </svg>
              <span className="h-px w-28 bg-gradient-to-r from-[#D8B25E]/60 to-transparent" />
            </div>

            <p className="max-w-xl text-base leading-relaxed text-[#BEB59D]">
              At <span className="text-[#F4ECD8] font-medium">Preet Mehndi Design</span>, every motif
              is drawn by hand with freshly steeped organic Sojat henna—blending timeless Punjabi
              bridal storytelling, delicate Rajasthani jaali, and modern Arabic silhouettes.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onBookBridal}
                className="inline-flex items-center gap-2.5 rounded-md bg-[#D8B25E] px-6 py-3 text-sm font-medium text-[#041B15] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#E8CA82] cursor-pointer"
              >
                <span>Book Bridal Consultation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 py-2 text-sm font-normal text-[#E8CA82] whitespace-nowrap shrink-0 underline decoration-[#D8B25E]/40 underline-offset-4 transition-colors hover:text-[#F4ECD8] hover:decoration-[#E8CA82]"
              >
                <span>Explore Portfolio</span>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#D8B25E]/15 pt-5 text-xs text-[#BEB59D]">
              <a
                href={STUDIO_INFO.mapsShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#F4ECD8] transition-colors hover:text-[#E8CA82]"
              >
                <MapPin className="h-3.5 w-3.5 text-[#D8B25E]" aria-hidden="true" />
                <span>Near Bakery Bites, Kahnuwan Road, Batala</span>
              </a>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{STUDIO_INFO.hours}</span>
            </div>
          </div>

          {/* Right Column: Matched-Height Visual Carrier */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[340px] overflow-hidden rounded-xl border border-[#D8B25E]/30 bg-[#07261E]">
              <HennaImage
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                title={STUDIO_INFO.name}
                className="h-full w-full object-cover lg:h-full"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#041B15]/70 via-transparent to-[#041B15]/20"
              />
              <div className="pointer-events-none absolute inset-3 rounded-lg border border-[#D8B25E]/20" />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip Below Hero Split */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-[#D8B25E]/15 rounded-xl border border-[#D8B25E]/20 bg-[#07261E]/75 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {PROOF_METRICS.map((item) => (
            <div key={item.label} className="px-6 py-5">
              <p className="font-display text-3xl font-semibold text-[#E8CA82] tabular-nums">
                {item.value}
              </p>
              <p className="mt-1 text-sm font-medium text-[#F4ECD8]">{item.label}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#BEB59D]">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
