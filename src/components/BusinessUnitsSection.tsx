import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useAssets } from '../context/AssetContext';
import { BUSINESS_UNITS } from '../data/nuederData';
import { ProductCategory, ProjectCategory } from '../types/nueder';
import { Reveal } from './MotionPrimitives';

interface BusinessUnitsSectionProps {
  onExploreBusiness: (productCategory: ProductCategory, projectCategory: ProjectCategory) => void;
}

export const BusinessUnitsSection: React.FC<BusinessUnitsSectionProps> = ({
  onExploreBusiness,
}) => {
  const { mediaOverrides } = useAssets();

  return (
    <section id="business" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12 lg:mb-16">
          <Reveal>
            <p className="text-xs font-semibold tracking-widest uppercase text-[#0756A5]">
              Our Business
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#071E43] [text-wrap:balance]">
              Five Integrated Core Business Units
            </h2>
            <p className="mt-4 text-base text-[#071E43]/75 leading-relaxed">
              PT Nueder Indonesia operates across five complementary engineering, infrastructure,
              and technology trading divisions—delivering end-to-end execution from design through
              managed operations.
            </p>
          </Reveal>
        </div>

        {/* Asymmetric 12-column Bento Layout: 2 Lead Units (6+6) followed by 3 Units (4+4+4) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8">
          {BUSINESS_UNITS.map((unit, idx) => {
            const imgSrc = mediaOverrides[unit.imageAssetKey] || unit.defaultImage;
            const spanClass = idx < 2 ? 'lg:col-span-6' : 'lg:col-span-4';

            return (
              <Reveal key={unit.id} delay={idx * 0.06} className={spanClass}>
                <article className="group h-full flex flex-col overflow-hidden rounded-lg border border-[#071E43]/12 bg-white transition-all duration-300 hover:border-[#0756A5]/40 hover:shadow-md">
                  {/* Media Frame */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#071E43]">
                    {imgSrc ? (
                      <img
                        src={imgSrc}
                        alt={`${unit.title} engineering infrastructure`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    ) : (
                      /* Dedicated Architectural Procurement Visual for General Trading & Technology */
                      <div className="relative h-full w-full flex flex-col justify-between p-6 sm:p-8 bg-[#071E43] text-white transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 400 300"
                          className="absolute inset-0 h-full w-full opacity-20 text-[#13B8C5]"
                          fill="none"
                        >
                          <rect x="36" y="42" width="120" height="90" stroke="currentColor" strokeWidth="1" />
                          <rect x="176" y="42" width="188" height="90" stroke="currentColor" strokeWidth="1" />
                          <rect x="36" y="152" width="200" height="106" stroke="currentColor" strokeWidth="1" />
                          <rect x="256" y="152" width="108" height="106" stroke="currentColor" strokeWidth="1" />
                          <path d="M96 132V152M270 132V152" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
                        </svg>
                        <div className="relative z-10 flex items-center justify-between text-xs font-mono text-[#13B8C5]">
                          <span>SUPPLY CHAIN &amp; TECH</span>
                          <span>UNIT 05</span>
                        </div>
                        <div className="relative z-10">
                          <p className="font-display text-lg font-bold text-white">
                            Procurement, Spare Parts &amp; Authorized Tech
                          </p>
                          <p className="mt-1 text-xs text-white/70">
                            Industrial components, IoT automation &amp; Enagic Japan water technology
                          </p>
                        </div>
                      </div>
                    )}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071E43]/70 via-transparent to-transparent"
                    />
                    <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold tracking-wider text-[#13B8C5]">
                        {unit.number}. CORE DIVISION
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#071E43] group-hover:text-[#0756A5] transition-colors">
                        {unit.title}
                      </h3>
                      <p className="mt-3 text-sm text-[#071E43]/75 leading-relaxed">
                        {unit.description}
                      </p>

                      <ul className="mt-5 space-y-2 border-t border-[#071E43]/8 pt-4">
                        {unit.capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="text-xs font-medium text-[#071E43]/80 flex items-center gap-2"
                          >
                            <span
                              aria-hidden="true"
                              className="h-1 w-3 bg-[#087FC0] shrink-0"
                            />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#071E43]/8">
                      <button
                        type="button"
                        onClick={() =>
                          onExploreBusiness(
                            unit.targetProductCategory,
                            unit.targetProjectCategory
                          )
                        }
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#0756A5] hover:text-[#071E43] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>Explore Business</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
