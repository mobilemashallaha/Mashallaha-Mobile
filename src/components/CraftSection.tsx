import {CRAFT_IMAGE, CRAFT_STEPS} from '../data/studioData';
import {HennaImage} from './HennaImage';

export function CraftSection() {
  return (
    <section id="craft" className="border-b border-[#D8B25E]/15 bg-[#041B15] py-16 lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Square Botanical Image */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-xl border border-[#D8B25E]/25 bg-[#07261E]">
              <HennaImage
                src={CRAFT_IMAGE.src}
                alt={CRAFT_IMAGE.alt}
                title="100% Natural Sojat Henna"
                className="h-full w-full object-cover lg:h-full"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-lg border border-[#D8B25E]/20"
              />
            </div>
          </div>

          {/* Right Organic Craft & Stain Ritual */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs tracking-[0.2em] uppercase text-[#D8B25E]">
              Organic Preparation
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold italic text-[#F4ECD8] sm:text-4xl text-balance">
              Pure Botanical Paste Mixed Fresh Daily
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#BEB59D]">
              Great henna design depends equally on the artist&apos;s hand and the purity
              of the paste. At Preet Mehndi Design, we prepare our own cones from scratch
              so the stain is gentle on sensitive skin and blooms into a deep, lasting
              mahogany tone.
            </p>

            <div className="mt-8 divide-y divide-[#D8B25E]/15 border-y border-[#D8B25E]/15">
              {CRAFT_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="sm:col-span-4">
                    <span className="text-xs font-medium tracking-widest text-[#D8B25E] tabular-nums">
                      {item.step}.
                    </span>
                    <h3 className="mt-1 font-display text-xl font-semibold text-[#F4ECD8]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[#BEB59D] sm:col-span-8">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
