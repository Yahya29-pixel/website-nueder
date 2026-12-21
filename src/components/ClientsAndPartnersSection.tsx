import React from 'react';
import { useAssets } from '../context/AssetContext';
import { useLanguage } from '../context/LanguageContext';
import { CLIENTS, GLOBAL_PARTNERSHIPS } from '../data/nuederData';
import { Reveal } from './MotionPrimitives';
import { OrganizationLogo } from './OrganizationLogo';

export const ClientsAndPartnersSection: React.FC = () => {
  const { mediaOverrides } = useAssets();
  const { t } = useLanguage();

  return (
    <>
      {/* SECTION J: OUR CLIENTS */}
      <section id="clients" className="bg-[#F3F7FB] py-20 lg:py-28 border-t border-[#071E43]/8">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <Reveal>
              <p className="text-xs font-semibold tracking-widest uppercase text-[#0756A5]">
                {t('Our Clients', 'Klien Kami')}
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#071E43] [text-wrap:balance]">
                {t('Trusted by Leading Organizations', 'Dipercaya oleh Organisasi Terkemuka')}
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="max-w-md text-sm text-[#071E43]/70 leading-relaxed">
                {t(
                  'Serving state institutions, leading Indonesian universities, national assurance & classification agencies, healthcare facilities, and industrial enterprises.',
                  'Melayani lembaga negara, universitas terkemuka di Indonesia, badan survei & klasifikasi nasional, fasilitas kesehatan, serta perusahaan industri.'
                )}
              </p>
            </Reveal>
          </div>
        </div>

        {/* Horizontal Infinite Borderless Logo Carousel */}
        <div className="relative overflow-hidden border-y border-[#071E43]/10 bg-white py-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28 bg-gradient-to-r from-white to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28 bg-gradient-to-l from-white to-transparent"
          />
          <div className="animate-nueder-marquee flex items-center gap-12 sm:gap-16 px-8">
            {[...CLIENTS, ...CLIENTS].map((client, idx) => {
              const logoSrc = mediaOverrides[client.imageAssetKey];
              return (
                <div
                  key={`${client.id}-${idx}`}
                  className="flex h-16 min-w-[140px] items-center justify-center shrink-0"
                  title={client.name}
                >
                  <OrganizationLogo
                    id={client.id}
                    name={client.name}
                    uploadedSrc={logoSrc}
                    size="md"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION K: GLOBAL PARTNERSHIP */}
      <section id="partnerships" className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <Reveal>
              <p className="text-xs font-semibold tracking-widest uppercase text-[#0756A5]">
                {t('Global Partnership', 'Kemitraan Global')}
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#071E43] [text-wrap:balance]">
                {t(
                  'Connecting Global Technology & Engineering Expertise',
                  'Menghubungkan Teknologi Global & Keahlian Rekayasa'
                )}
              </h2>
            </Reveal>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 items-center gap-10 lg:gap-12 border-t border-[#071E43]/10 pt-12">
            {GLOBAL_PARTNERSHIPS.map((partner, idx) => {
              const partnerLogo = mediaOverrides[partner.logoAssetKey];
              return (
                <Reveal key={partner.id} delay={idx * 0.06}>
                  <div
                    className="flex min-h-[72px] items-center justify-center"
                    title={partner.name}
                  >
                    <OrganizationLogo
                      id={partner.id}
                      name={partner.name}
                      uploadedSrc={partnerLogo}
                      size="lg"
                    />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
