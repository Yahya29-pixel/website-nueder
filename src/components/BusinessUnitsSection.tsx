import React from 'react';
import { ArrowRight, Upload } from 'lucide-react';
import { useAssets } from '../context/AssetContext';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS_UNITS } from '../data/nuederData';
import { ProductCategory, ProjectCategory } from '../types/nueder';
import { Reveal } from './MotionPrimitives';

interface BusinessUnitsSectionProps {
  onExploreBusiness: (productCategory: ProductCategory, projectCategory: ProjectCategory) => void;
  onOpenEnagicCatalog?: () => void;
}

export const BusinessUnitsSection: React.FC<BusinessUnitsSectionProps> = ({
  onExploreBusiness,
  onOpenEnagicCatalog,
}) => {
  const { mediaOverrides, setIsAdminModalOpen } = useAssets();
  const { lang, t } = useLanguage();

  return (
    <section id="business" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12 lg:mb-16">
          <Reveal>
            <p className="text-xs font-semibold tracking-widest uppercase text-[#0756A5]">
              {t('Our Business', 'Bisnis Kami')}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#071E43] [text-wrap:balance]">
              {t('Core Business', 'Bisnis Inti')}
            </h2>
            <p className="mt-4 text-base text-[#071E43]/75 leading-relaxed">
              {t(
                'PT Nueder Indonesia operates across four complementary engineering, infrastructure, technology trading, and authorized water system distribution divisions—delivering end-to-end execution from design through support.',
                'PT Nueder Indonesia beroperasi di empat divisi rekayasa, infrastruktur, perdagangan teknologi, dan distribusi sistem air resmi yang saling melengkapi—menghadirkan eksekusi menyeluruh mulai perancangan hingga dukungan purnajual.'
              )}
            </p>
          </Reveal>
        </div>

        {/* Balanced 2x2 Core Business Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {BUSINESS_UNITS.map((unit, idx) => {
            const imgSrc = mediaOverrides[unit.imageAssetKey] || unit.defaultImage;
            const title = t(unit.title, unit.titleId);
            const description = t(unit.description, unit.descriptionId);
            const capabilities = lang === 'id' ? unit.capabilitiesId : unit.capabilities;

            return (
              <Reveal key={unit.id} delay={idx * 0.06}>
                <article className="group h-full flex flex-col overflow-hidden rounded-lg border border-[#071E43]/12 bg-white transition-all duration-300 hover:border-[#0756A5]/40 hover:shadow-md">
                  {/* Media Frame */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#071E43]">
                    {imgSrc ? (
                      <img
                        src={imgSrc}
                        alt={title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    ) : (
                      /* Clean Architectural Card Fallback with Direct Upload Trigger */
                      <div className="relative h-full w-full flex flex-col justify-between p-6 sm:p-8 bg-gradient-to-br from-[#071E43] to-[#0756A5] text-white transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 400 300"
                          className="absolute inset-0 h-full w-full opacity-20 text-[#13B8C5]"
                          fill="none"
                        >
                          <circle cx="310" cy="70" r="78" stroke="currentColor" strokeWidth="1" />
                          <circle cx="310" cy="70" r="46" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
                          <rect x="32" y="42" width="144" height="100" stroke="currentColor" strokeWidth="1" />
                          <line x1="32" y1="168" x2="260" y2="168" stroke="currentColor" strokeWidth="1" />
                        </svg>
                        <div className="relative z-10 flex items-center justify-between text-xs font-mono text-[#13B8C5]">
                          <span>
                            {unit.id === 'enagic-distributor'
                              ? t('ENAGIC JAPAN AUTHORIZED', 'DISTRIBUTOR RESMI ENAGIC JEPANG')
                              : t('SUPPLY CHAIN & TECH', 'RANTAI PASOK & TEKNOLOGI')}
                          </span>
                          <button
                            type="button"
                            onClick={() => setIsAdminModalOpen(true)}
                            className="inline-flex items-center gap-1.5 rounded border border-white/25 bg-white/10 px-2.5 py-1 text-[11px] font-sans font-semibold text-white hover:bg-white/20 transition-colors cursor-pointer"
                          >
                            <Upload className="h-3 w-3" />
                            <span>{t('Upload Cover', 'Unggah Foto')}</span>
                          </button>
                        </div>
                        <div className="relative z-10">
                          <p className="font-display text-lg font-bold text-white">
                            {title}
                          </p>
                          <p className="mt-1 text-xs text-white/75">
                            {unit.id === 'enagic-distributor'
                              ? t(
                                  'Leveluk K8, Super 501 & Japanese ionization systems',
                                  'Leveluk K8, Super 501 & sistem ionisasi air Jepang'
                                )
                              : t(
                                  'Industrial components, hangar doors & authorized technology',
                                  'Komponen industri, pintu hanggar & teknologi resmi'
                                )}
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
                        {unit.number}. {t('CORE DIVISION', 'DIVISI INTI')}
                      </span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#071E43] group-hover:text-[#0756A5] transition-colors">
                        {title}
                      </h3>
                      <p className="mt-3 text-sm text-[#071E43]/75 leading-relaxed">
                        {description}
                      </p>

                      <ul className="mt-5 space-y-2 border-t border-[#071E43]/8 pt-4">
                        {capabilities.map((cap) => (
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
                        onClick={() => {
                          if (unit.id === 'enagic-distributor' && onOpenEnagicCatalog) {
                            onOpenEnagicCatalog();
                            return;
                          }
                          onExploreBusiness(
                            unit.targetProductCategory,
                            unit.targetProjectCategory
                          );
                        }}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-[#0756A5] hover:text-[#071E43] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>
                          {unit.id === 'enagic-distributor' && onOpenEnagicCatalog
                            ? t('View Enagic Catalog', 'Lihat Katalog Enagic')
                            : t('Explore Business', 'Jelajahi Bisnis')}
                        </span>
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
