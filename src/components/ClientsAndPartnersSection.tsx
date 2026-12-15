import React from 'react';
import { Award, Globe2, Upload } from 'lucide-react';
import { useAssets } from '../context/AssetContext';
import { CLIENTS, GLOBAL_PARTNERSHIPS } from '../data/nuederData';
import { Reveal } from './MotionPrimitives';

export const ClientsAndPartnersSection: React.FC = () => {
  const { mediaOverrides, setIsAdminModalOpen } = useAssets();

  return (
    <>
      {/* SECTION J: OUR CLIENTS */}
      <section id="clients" className="bg-[#F3F7FB] py-20 lg:py-28 border-t border-[#071E43]/8">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <Reveal>
              <p className="text-xs font-semibold tracking-widest uppercase text-[#0756A5]">
                Our Clients
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#071E43] [text-wrap:balance]">
                Trusted by Leading Organizations
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="max-w-md text-sm text-[#071E43]/70 leading-relaxed">
                Serving public institutions, leading Indonesian universities, power utilities, and
                multinational industrial enterprises.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Horizontal Infinite Logo Carousel */}
        <div className="relative overflow-hidden border-y border-[#071E43]/10 bg-white py-6 mb-12">
          <div className="animate-nueder-marquee flex items-center gap-6 px-4">
            {[...CLIENTS, ...CLIENTS].map((client, idx) => {
              const logoSrc = mediaOverrides[client.imageAssetKey];
              return (
                <div
                  key={`${client.id}-${idx}`}
                  className="flex h-16 min-w-[200px] items-center justify-center rounded-md border border-[#071E43]/10 bg-white px-5 shrink-0"
                >
                  {logoSrc ? (
                    <img
                      src={logoSrc}
                      alt={`${client.name} logo`}
                      referrerPolicy="no-referrer"
                      className="max-h-10 w-auto object-contain"
                    />
                  ) : (
                    <span className="font-display text-sm font-bold tracking-tight text-[#071E43] whitespace-nowrap">
                      {client.name}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Clean White Grid Directory of all 26 Organizations */}
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
            {CLIENTS.map((client, idx) => {
              const logoSrc = mediaOverrides[client.imageAssetKey];
              return (
                <Reveal key={client.id} delay={(idx % 6) * 0.03}>
                  <div className="group h-28 flex flex-col items-center justify-center rounded-md border border-[#071E43]/10 bg-white p-4 text-center transition-all duration-200 hover:border-[#0756A5]/40 hover:shadow-xs">
                    {logoSrc ? (
                      <img
                        src={logoSrc}
                        alt={`${client.name} official logo`}
                        referrerPolicy="no-referrer"
                        className="max-h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
                      />
                    ) : (
                      <>
                        <p className="font-display text-sm font-bold text-[#071E43] leading-snug">
                          {client.name}
                        </p>
                        <p className="mt-1.5 text-[11px] text-[#071E43]/55 leading-tight">
                          {client.sector}
                        </p>
                      </>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION K: GLOBAL PARTNERSHIP */}
      <section id="partnerships" className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 lg:mb-14">
            <Reveal>
              <p className="text-xs font-semibold tracking-widest uppercase text-[#0756A5]">
                Global Partnership
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#071E43] [text-wrap:balance]">
                Connecting Global Technology &amp; Engineering Expertise
              </h2>
              <p className="mt-4 text-base text-[#071E43]/75 leading-relaxed">
                Through formal representation agreements and joint technical coordination, PT Nueder
                Indonesia brings specialized international engineering systems directly to Indonesian
                infrastructure projects.
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {GLOBAL_PARTNERSHIPS.map((partner, idx) => {
              const partnerLogo = mediaOverrides[partner.logoAssetKey];
              const certImg = mediaOverrides[partner.certificateAssetKey];
              const visitImg = mediaOverrides[partner.visitAssetKey];

              return (
                <Reveal key={partner.id} delay={idx * 0.1}>
                  <article className="h-full flex flex-col justify-between rounded-lg border border-[#071E43]/12 bg-white overflow-hidden">
                    {/* Partner Header */}
                    <div className="border-b border-[#071E43]/10 bg-[#071E43] p-6 sm:p-8 text-white">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-xs font-semibold tracking-wider uppercase text-[#13B8C5]">
                            {partner.country} · Strategic Principal
                          </p>
                          <h3 className="mt-2 font-display text-2xl font-bold text-white">
                            {partner.name}
                          </h3>
                        </div>

                        <div className="flex h-14 w-28 items-center justify-center rounded bg-white p-2 shrink-0">
                          {partnerLogo ? (
                            <img
                              src={partnerLogo}
                              alt={`${partner.name} logo`}
                              referrerPolicy="no-referrer"
                              className="max-h-full max-w-full object-contain"
                            />
                          ) : (
                            <span className="font-display text-xs font-bold text-[#071E43] text-center leading-tight">
                              {partner.name}
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="mt-3 text-sm font-medium text-white/85">{partner.focus}</p>
                    </div>

                    {/* Partnership Content & Documentation Slots */}
                    <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                      <div>
                        <p className="text-sm text-[#071E43]/80 leading-relaxed">
                          {partner.description}
                        </p>

                        <ul className="mt-5 space-y-2.5 border-t border-[#071E43]/8 pt-5">
                          {partner.highlights.map((item) => (
                            <li
                              key={item}
                              className="text-xs sm:text-sm text-[#071E43]/80 flex items-start gap-2.5"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1 w-3 bg-[#0756A5] shrink-0"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Partnership Evidence Slots: Certificate & International Visit */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#071E43]/8 pt-6">
                        <div className="rounded-md border border-[#071E43]/10 bg-[#F3F7FB] p-3.5">
                          <div className="flex items-center justify-between text-xs font-semibold text-[#071E43] mb-2">
                            <span className="inline-flex items-center gap-1.5">
                              <Award className="h-3.5 w-3.5 text-[#0756A5]" />
                              <span>Partnership Certificate</span>
                            </span>
                          </div>
                          {certImg ? (
                            <img
                              src={certImg}
                              alt={`${partner.name} partnership certificate`}
                              referrerPolicy="no-referrer"
                              className="aspect-[4/3] w-full rounded object-cover"
                            />
                          ) : (
                            <div className="aspect-[4/3] w-full rounded border border-dashed border-[#071E43]/20 bg-white flex flex-col items-center justify-center p-3 text-center">
                              <p className="text-[11px] text-[#071E43]/60">
                                Official Certificate Image Slot
                              </p>
                              <button
                                type="button"
                                onClick={() => setIsAdminModalOpen(true)}
                                className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[#0756A5] hover:text-[#071E43] cursor-pointer"
                              >
                                <Upload className="h-3 w-3" />
                                <span>Upload</span>
                              </button>
                            </div>
                          )}
                        </div>

                        <div className="rounded-md border border-[#071E43]/10 bg-[#F3F7FB] p-3.5">
                          <div className="flex items-center justify-between text-xs font-semibold text-[#071E43] mb-2">
                            <span className="inline-flex items-center gap-1.5">
                              <Globe2 className="h-3.5 w-3.5 text-[#0756A5]" />
                              <span>Technical Collaboration</span>
                            </span>
                          </div>
                          {visitImg ? (
                            <img
                              src={visitImg}
                              alt={`${partner.name} technical collaboration`}
                              referrerPolicy="no-referrer"
                              className="aspect-[4/3] w-full rounded object-cover"
                            />
                          ) : (
                            <div className="aspect-[4/3] w-full rounded border border-dashed border-[#071E43]/20 bg-white flex flex-col items-center justify-center p-3 text-center">
                              <p className="text-[11px] text-[#071E43]/60">
                                Factory Visit / Collaboration Slot
                              </p>
                              <button
                                type="button"
                                onClick={() => setIsAdminModalOpen(true)}
                                className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[#0756A5] hover:text-[#071E43] cursor-pointer"
                              >
                                <Upload className="h-3 w-3" />
                                <span>Upload</span>
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
