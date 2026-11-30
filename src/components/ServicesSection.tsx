import {Check, ArrowUpRight} from 'lucide-react';
import {MEHNDI_SERVICES, MehndiService} from '../data/studioData';
import {HennaImage} from './HennaImage';

interface ServicesSectionProps {
  selectedServiceId: string;
  onSelectService: (service: MehndiService) => void;
}

export function ServicesSection({
  selectedServiceId,
  onSelectService,
}: ServicesSectionProps) {
  return (
    <section id="services" className="border-b border-[#D8B25E]/15 bg-[#041B15] py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#D8B25E]">
              Signature Offerings
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold italic text-[#F4ECD8] sm:text-4xl text-balance">
              Crafted for Every Ceremonial Moment
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#BEB59D]">
            Explore our signature henna styles and select any offering below to
            pre-fill your studio or on-venue appointment request in Batala.
          </p>
        </div>

        {/* Asymmetric Bento Grid with Edge-to-Edge Mehndi Design Photography */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {MEHNDI_SERVICES.map((service, index) => {
            const isFeatured = index === 0;
            const isSelected = selectedServiceId === service.id;

            return (
              <article
                key={service.id}
                className={`group flex flex-col overflow-hidden rounded-xl border transition-colors duration-150 ${
                  isFeatured ? 'lg:col-span-7' : index === 1 ? 'lg:col-span-5' : 'lg:col-span-6'
                } ${
                  isSelected
                    ? 'border-[#D8B25E]/70 bg-[#0A3328]'
                    : 'border-[#D8B25E]/20 bg-[#07261E] hover:border-[#D8B25E]/45'
                }`}
              >
                {/* Flush Top Design Photography */}
                {isFeatured && service.secondaryImage ? (
                  <div className="grid grid-cols-1 border-b border-[#D8B25E]/15 sm:grid-cols-12">
                    <div className="relative aspect-[4/3] overflow-hidden bg-[#041B15] sm:col-span-7 sm:aspect-auto sm:h-64">
                      <HennaImage
                        src={service.imageSrc}
                        alt={service.imageAlt}
                        title={service.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#041B15]/55 via-transparent to-transparent"
                      />
                    </div>
                    <div className="relative hidden overflow-hidden border-l border-[#D8B25E]/15 bg-[#041B15] sm:col-span-5 sm:block sm:h-64">
                      <HennaImage
                        src={service.secondaryImage.src}
                        alt={service.secondaryImage.alt}
                        title={service.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#041B15]/55 via-transparent to-transparent"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="relative aspect-[4/3] max-h-64 w-full overflow-hidden border-b border-[#D8B25E]/15 bg-[#041B15]">
                    <HennaImage
                      src={service.imageSrc}
                      alt={service.imageAlt}
                      title={service.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#041B15]/55 via-transparent to-transparent"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    {/* Quiet metadata row with typographic separators (no pill boxes) */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#BEB59D]">
                      <span className="font-medium tracking-wider uppercase text-[#D8B25E] tabular-nums">
                        {service.number}. {service.coverage}
                      </span>
                      <span className="tabular-nums">Session · {service.duration}</span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-semibold text-[#F4ECD8] sm:text-[1.65rem]">
                      {service.title}
                    </h3>
                    <p className="mt-1 text-xs tracking-wide text-[#E8CA82]/90">
                      {service.subtitle}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#BEB59D]">
                      {service.description}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-[#D8B25E]/15 pt-4">
                      {service.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-start gap-2.5 text-sm text-[#F4ECD8]/90"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#D8B25E]"
                            aria-hidden="true"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#D8B25E]/15 pt-4">
                    <span className="text-xs text-[#BEB59D]">
                      {isSelected ? 'Selected for booking' : 'Custom quote on consultation'}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectService(service)}
                      className={`inline-flex items-center gap-1.5 rounded-md px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                        isSelected
                          ? 'bg-[#D8B25E] text-[#041B15]'
                          : 'border border-[#D8B25E]/35 text-[#E8CA82] hover:border-[#D8B25E] hover:bg-[#D8B25E]/10'
                      }`}
                    >
                      <span>{isSelected ? 'Proceed to Booking' : 'Select Package'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
