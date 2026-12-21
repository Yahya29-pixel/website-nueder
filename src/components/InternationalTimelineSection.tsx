import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Globe, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { INTERNATIONAL_TIMELINE } from '../data/nuederData';
import { Reveal } from './MotionPrimitives';

export const InternationalTimelineSection: React.FC = () => {
  const { t } = useLanguage();
  const [activeId, setActiveId] = useState<string>(INTERNATIONAL_TIMELINE[0].id);
  const activeEvent =
    INTERNATIONAL_TIMELINE.find((e) => e.id === activeId) || INTERNATIONAL_TIMELINE[0];

  return (
    <section
      id="international"
      className="bg-[#071E43] text-white py-20 lg:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 lg:mb-14">
          <Reveal>
            <p className="text-xs font-semibold tracking-widest uppercase text-[#13B8C5]">
              {t('International Experience', 'Pengalaman Internasional')}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
              {t(
                'Cross-Border Technical & Factory Engagement',
                'Keterlibatan Teknis & Kunjungan Pabrik Lintas Negara'
              )}
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="max-w-md text-sm text-white/75 leading-relaxed">
              {t(
                'Ongoing international training, factory quality audits, and technical conferences with global OEM principals across Asia-Pacific.',
                'Pelatihan internasional berkelanjutan, audit mutu pabrik, serta konferensi teknis bersama prinsipal OEM global di kawasan Asia-Pasifik.'
              )}
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Stylized Vector World / Asia-Pacific Hub Map */}
          <div className="lg:col-span-6">
            <Reveal>
              <div className="relative overflow-hidden rounded-lg border border-white/15 bg-white/[0.03] p-6 sm:p-8">
                <div className="flex items-center justify-between text-xs font-mono text-[#13B8C5] mb-4">
                  <span className="inline-flex items-center gap-2">
                    <Globe className="h-4 w-4" />
                    <span>{t('ASIA-PACIFIC & GLOBAL NETWORK', 'JARINGAN ASIA-PASIFIK & GLOBAL')}</span>
                  </span>
                  <span>{t('JAKARTA HQ HUB', 'PUSAT JAKARTA')}</span>
                </div>

                <div className="relative aspect-[16/10] w-full rounded border border-white/10 bg-[#051633] overflow-hidden">
                  <svg
                    viewBox="0 0 100 65"
                    className="h-full w-full"
                    aria-label={t(
                      'Interactive regional map of PT Nueder Indonesia international activities',
                      'Peta regional interaktif aktivitas internasional PT Nueder Indonesia'
                    )}
                  >
                    <g stroke="#ffffff" strokeOpacity="0.06" strokeWidth="0.25">
                      <line x1="0" y1="16" x2="100" y2="16" />
                      <line x1="0" y1="32" x2="100" y2="32" />
                      <line x1="0" y1="48" x2="100" y2="48" />
                      <line x1="25" y1="0" x2="25" y2="65" />
                      <line x1="50" y1="0" x2="50" y2="65" />
                      <line x1="75" y1="0" x2="75" y2="65" />
                    </g>

                    <g fill="#087FC0" fillOpacity="0.22" stroke="#13B8C5" strokeOpacity="0.35" strokeWidth="0.3">
                      <path d="M12,18 L28,12 L42,15 L45,28 L30,30 L18,26 Z" />
                      <path d="M48,28 L64,26 L68,42 L61,51 L55,42 Z" />
                      <path d="M64,18 L86,16 L90,34 L76,42 L65,36 Z" />
                      <path d="M66,37 L77,40 L76,53 L69,55 L66,46 Z" />
                      <path d="M66,57 L74,56 L84,59 L88,62 L73,62 L66,60 Z" />
                    </g>

                    <g>
                      <circle cx="71" cy="60" r="1.5" fill="#FFFFFF" />
                      <text x="73.2" y="61" fill="#FFFFFF" fontSize="2.4" fontFamily="Manrope, sans-serif">
                        Jakarta HQ
                      </text>
                    </g>

                    {INTERNATIONAL_TIMELINE.map((ev) => {
                      const isSelected = ev.id === activeEvent.id;
                      return (
                        <g key={ev.id}>
                          <path
                            d={`M 71 60 Q ${(71 + ev.coordinates.x) / 2 - 4} ${
                              Math.min(60, ev.coordinates.y) - 6
                            } ${ev.coordinates.x} ${ev.coordinates.y}`}
                            fill="none"
                            stroke={isSelected ? '#13B8C5' : '#087FC0'}
                            strokeOpacity={isSelected ? 0.95 : 0.35}
                            strokeWidth={isSelected ? 0.55 : 0.25}
                            strokeDasharray={isSelected ? 'none' : '1 1'}
                          />
                          <circle
                            cx={ev.coordinates.x}
                            cy={ev.coordinates.y}
                            r={isSelected ? 2.1 : 1.2}
                            fill={isSelected ? '#13B8C5' : '#FFFFFF'}
                            fillOpacity={isSelected ? 1 : 0.65}
                            className="cursor-pointer"
                            onClick={() => setActiveId(ev.id)}
                          />
                        </g>
                      );
                    })}
                  </svg>
                </div>

                <motion.div
                  key={activeEvent.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="mt-6 border-t border-white/10 pt-5"
                >
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#13B8C5]">
                    <span>{t(activeEvent.year, activeEvent.yearId || activeEvent.year)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeEvent.partner}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 text-white/80">
                      <MapPin className="h-3.5 w-3.5" />
                      <span>{activeEvent.location}</span>
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold text-white">
                    {t(activeEvent.title, activeEvent.titleId)}
                  </h3>
                  <p className="mt-2 text-sm text-white/80 leading-relaxed">
                    {t(activeEvent.description, activeEvent.descriptionId)}
                  </p>
                </motion.div>
              </div>
            </Reveal>
          </div>

          {/* Right: Interactive Chronological Timeline */}
          <div className="lg:col-span-6 space-y-3">
            {INTERNATIONAL_TIMELINE.map((ev, idx) => {
              const isSelected = ev.id === activeEvent.id;
              return (
                <Reveal key={ev.id} delay={idx * 0.05}>
                  <button
                    type="button"
                    onClick={() => setActiveId(ev.id)}
                    className={`w-full text-left rounded-lg border p-5 transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'border-[#13B8C5] bg-white/[0.09]'
                        : 'border-white/12 bg-white/[0.03] hover:bg-white/[0.06] hover:border-white/25'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[#13B8C5] tabular-nums">
                        {t(ev.year, ev.yearId || ev.year)} · {ev.partner}
                      </span>
                      <span className="text-xs text-white/65">{ev.location}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-base sm:text-lg font-bold text-white">
                      {t(ev.title, ev.titleId)}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-white/70 leading-relaxed">
                      {t(ev.description, ev.descriptionId)}
                    </p>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
