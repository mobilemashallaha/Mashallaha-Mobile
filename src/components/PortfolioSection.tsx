import {useEffect, useState} from 'react';
import {Maximize2, X, ArrowRight} from 'lucide-react';
import {PORTFOLIO_WORKS, PortfolioWork} from '../data/studioData';
import {HennaImage} from './HennaImage';

type FilterCategory = 'All' | PortfolioWork['category'];

const FILTER_TABS: {label: string; value: FilterCategory}[] = [
  {label: 'All Works', value: 'All'},
  {label: 'Bridal', value: 'Bridal'},
  {label: 'Arabic', value: 'Arabic'},
  {label: 'Festive', value: 'Festive'},
  {label: 'Organic Craft', value: 'Organic Craft'},
];

interface PortfolioSectionProps {
  onRequestDesign: (workTitle: string) => void;
}

export function PortfolioSection({onRequestDesign}: PortfolioSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');
  const [lightboxWork, setLightboxWork] = useState<PortfolioWork | null>(null);

  const filteredWorks =
    activeFilter === 'All'
      ? PORTFOLIO_WORKS
      : PORTFOLIO_WORKS.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (!lightboxWork) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxWork(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxWork]);

  return (
    <section
      id="portfolio"
      className="border-b border-[#D8B25E]/15 bg-[#07261E]/45 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#D8B25E]">
              Curated Portfolio
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold italic text-[#F4ECD8] sm:text-4xl text-balance">
              Fine-Line Henna &amp; Bridal Galleries
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter portfolio by mehndi style"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-[#D8B25E]/20 bg-[#041B15] p-1"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.value)}
                  className={`rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? 'bg-[#D8B25E] text-[#041B15]'
                      : 'text-[#BEB59D] hover:text-[#F4ECD8]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Media-First Asymmetric Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredWorks.map((work, index) => {
            const spanClass =
              activeFilter === 'All' && index === 0
                ? 'md:col-span-2 lg:col-span-2 lg:row-span-2'
                : 'col-span-1';

            return (
              <button
                key={work.id}
                type="button"
                onClick={() => setLightboxWork(work)}
                className={`group relative flex flex-col overflow-hidden rounded-xl border border-[#D8B25E]/22 bg-[#041B15] text-left transition-colors duration-150 hover:border-[#D8B25E]/60 cursor-pointer ${spanClass}`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-[#07261E] ${
                    activeFilter === 'All' && index === 0
                      ? 'aspect-[4/3] lg:h-full lg:min-h-[440px]'
                      : 'aspect-[4/3]'
                  }`}
                >
                  <HennaImage
                    src={work.imageSrc}
                    alt={work.imageAlt}
                    title={work.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#041B15]/95 via-[#041B15]/25 to-transparent"
                  />

                  <span
                    aria-hidden="true"
                    className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#D8B25E]/35 bg-[#041B15]/80 text-[#E8CA82] opacity-85 transition-opacity group-hover:opacity-100"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#D8B25E]">
                      <span>{work.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#BEB59D]">{work.styleTag}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#F4ECD8]">
                      {work.title}
                    </h3>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxWork && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#020E0B]/90 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setLightboxWork(null)}
        >
          <div
            className="relative grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-xl border border-[#D8B25E]/35 bg-[#041B15] lg:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close design preview"
              onClick={() => setLightboxWork(null)}
              className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#D8B25E]/35 bg-[#041B15]/90 text-[#F4ECD8] transition-colors hover:border-[#D8B25E] hover:text-[#E8CA82] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[4/3] bg-[#07261E] lg:col-span-7 lg:aspect-auto lg:min-h-[420px]">
              <HennaImage
                src={lightboxWork.imageSrc}
                alt={lightboxWork.imageAlt}
                title={lightboxWork.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between p-7 lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#D8B25E]">
                  <span>{lightboxWork.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#BEB59D]">{lightboxWork.stainNote}</span>
                </div>

                <h3
                  id="lightbox-title"
                  className="mt-3 font-display text-3xl font-semibold italic text-[#E8CA82]"
                >
                  {lightboxWork.title}
                </h3>

                <p className="mt-2 text-xs tracking-wide text-[#BEB59D]">
                  {lightboxWork.styleTag}
                </p>

                <p className="mt-5 text-sm leading-relaxed text-[#F4ECD8]/90">
                  {lightboxWork.description}
                </p>
              </div>

              <div className="mt-8 border-t border-[#D8B25E]/15 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    const title = lightboxWork.title;
                    setLightboxWork(null);
                    onRequestDesign(title);
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#D8B25E] px-5 py-3 text-sm font-medium text-[#041B15] transition-colors hover:bg-[#E8CA82] cursor-pointer"
                >
                  <span>Request Similar Design</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
