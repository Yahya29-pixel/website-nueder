import React, { useEffect } from 'react';
import {
  ArrowLeft,
  Check,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { useAssets } from '../context/AssetContext';
import { useLanguage } from '../context/LanguageContext';
import verticalTransportImg from '../assets/images/business_vertical_transport_1797343079674.jpg';
import waterTreatmentImg from '../assets/images/business_water_treatment_1797343081158.jpg';
import {
  COMPANY_INFO,
  GLOBAL_PARTNERSHIPS,
  PRODUCTS,
} from '../data/nuederData';
import { BrandLogo } from './BrandLogo';
import { Reveal } from './MotionPrimitives';

export type CatalogSlug =
  | 'enagic'
  | 'vertical-transportation'
  | 'water-treatment'
  | 'diesel-generator-set';

export const CATALOG_ITEMS: {
  slug: CatalogSlug;
  hash: string;
  labelEn: string;
  labelId: string;
}[] = [
  {
    slug: 'enagic',
    hash: '#/enagic-catalog',
    labelEn: 'Enagic',
    labelId: 'Enagic',
  },
  {
    slug: 'vertical-transportation',
    hash: '#/catalog/vertical-transportation',
    labelEn: 'Building Vertical Transportation',
    labelId: 'Building Vertical Transportation',
  },
  {
    slug: 'water-treatment',
    hash: '#/catalog/water-treatment',
    labelEn: 'Water Treatment',
    labelId: 'Water Treatment',
  },
  {
    slug: 'diesel-generator-set',
    hash: '#/catalog/diesel-generator-set',
    labelEn: 'Diesel Generator Set',
    labelId: 'Diesel Generator Set',
  },
];

interface DivisionCatalogPageProps {
  slug: Exclude<CatalogSlug, 'enagic'>;
  onBackHome: () => void;
  onNavigateCatalog: (slug: CatalogSlug) => void;
}

interface DivisionConfig {
  eyebrowEn: string;
  eyebrowId: string;
  titleEn: string;
  titleId: string;
  descEn: string;
  descId: string;
  heroImage?: string;
  partners: { name: string; logo: string }[];
  productCategory?: 'Water Treatment' | 'Vertical Transportation';
}

const DIVISION_CONFIGS: Record<Exclude<CatalogSlug, 'enagic'>, DivisionConfig> = {
  'vertical-transportation': {
    eyebrowEn: 'Engineering Solutions Catalog',
    eyebrowId: 'Katalog Solusi Rekayasa',
    titleEn: 'Building Vertical Transportation',
    titleId: 'Building Vertical Transportation',
    descEn:
      'High-rise passenger elevators, commercial escalators, accessibility stairlifts, and wide-span aircraft & industrial hangar doors—engineered, supplied, installed, and maintained by PT Nueder Indonesia.',
    descId:
      'Elevator penumpang gedung tinggi, eskalator komersial, stairlift aksesibilitas, serta pintu hanggar pesawat dan industri bentang lebar—dirancang, dipasok, dipasang, dan dirawat oleh PT Nueder Indonesia.',
    heroImage: verticalTransportImg,
    partners: [
      { name: 'Delfar Elevator', logo: '/assets/aistudio/image_5245e9d4.png' },
      { name: 'Fuji', logo: '/assets/aistudio/image_bcd19c2e.png' },
    ],
    productCategory: 'Vertical Transportation',
  },
  'water-treatment': {
    eyebrowEn: 'Engineering Solutions Catalog',
    eyebrowId: 'Katalog Solusi Rekayasa',
    titleEn: 'Water Treatment',
    titleId: 'Water Treatment',
    descEn:
      'Industrial water treatment plants (WTP), Reverse Osmosis (RO) systems, biological wastewater treatment (WWTP), and modular filtration assemblies built for industrial compliance and reliability.',
    descId:
      'Instalasi pengolahan air industri (WTP), sistem Reverse Osmosis (RO), pengolahan air limbah biologis (WWTP), serta rangkaian filtrasi modular untuk keandalan dan baku mutu lingkungan industri.',
    heroImage: waterTreatmentImg,
    partners: [],
    productCategory: 'Water Treatment',
  },
  'diesel-generator-set': {
    eyebrowEn: 'Power Generation Catalog',
    eyebrowId: 'Katalog Pembangkit Daya',
    titleEn: 'Diesel Generator Set',
    titleId: 'Diesel Generator Set',
    descEn:
      'Strategic procurement, engineering integration, commissioning, and spare parts support for industrial diesel generator sets in collaboration with Shandong Huali Electromechanical Co., Ltd.',
    descId:
      'Pengadaan strategis, integrasi rekayasa, komisioning, dan dukungan suku cadang diesel generator set industri bersama mitra resmi Shandong Huali Electromechanical Co., Ltd.',
    partners: [
      {
        name: 'Shandong Huali Electromechanical Co., Ltd.',
        logo: '/assets/aistudio/image_26b6ec96.png',
      },
    ],
  },
};

export const DivisionCatalogPage: React.FC<DivisionCatalogPageProps> = ({
  slug,
  onBackHome,
  onNavigateCatalog,
}) => {
  const { mediaOverrides } = useAssets();
  const { lang, setLang, t } = useLanguage();
  const config = DIVISION_CONFIGS[slug];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [slug]);

  const products = config.productCategory
    ? PRODUCTS.filter((p) => p.category === config.productCategory)
    : [];

  const hualiPartner =
    slug === 'diesel-generator-set'
      ? GLOBAL_PARTNERSHIPS.find((p) => p.id === 'shandong-huali')
      : undefined;

  const buildWhatsAppHref = (itemName: string) => {
    const msg =
      lang === 'id'
        ? `Halo PT Nueder Indonesia, saya ingin konsultasi teknis / penawaran mengenai: ${itemName}.`
        : `Hello PT Nueder Indonesia, I would like to request technical consultation / quotation for: ${itemName}.`;
    return `${COMPANY_INFO.whatsapp.url}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#071E43]">
      {/* Dedicated Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#071E43]/10 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-[1320px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 min-w-0">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 rounded-md border border-[#071E43]/15 bg-[#F3F7FB] px-3.5 py-2 text-xs font-semibold text-[#071E43] hover:bg-[#071E43] hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t('Back to Home', 'Kembali ke Beranda')}</span>
            </button>
            <div className="hidden md:block h-6 w-px bg-[#071E43]/15" aria-hidden="true" />
            <div className="hidden md:flex items-center gap-3">
              <BrandLogo variant="dark" />
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div
              role="group"
              aria-label={t('Language selection', 'Pilihan bahasa')}
              className="inline-flex items-center rounded-md border border-[#071E43]/15 bg-[#F3F7FB] p-0.5"
            >
              <button
                type="button"
                onClick={() => setLang('id')}
                aria-pressed={lang === 'id'}
                aria-label="Bahasa Indonesia"
                title="Bahasa Indonesia"
                className={`inline-flex items-center justify-center rounded px-2 py-1.5 transition-all cursor-pointer ${
                  lang === 'id' ? 'bg-[#071E43] opacity-100' : 'opacity-55 hover:opacity-100'
                }`}
              >
                <svg
                  width="20"
                  height="14"
                  viewBox="0 0 60 42"
                  fill="none"
                  aria-hidden="true"
                  className="rounded-[2px] ring-1 ring-black/15"
                >
                  <rect width="60" height="21" fill="#CE1126" />
                  <rect y="21" width="60" height="21" fill="#FFFFFF" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                aria-label="English"
                title="English"
                className={`inline-flex items-center justify-center rounded px-2 py-1.5 transition-all cursor-pointer ${
                  lang === 'en' ? 'bg-[#071E43] opacity-100' : 'opacity-55 hover:opacity-100'
                }`}
              >
                <svg
                  width="20"
                  height="14"
                  viewBox="0 0 60 42"
                  fill="none"
                  aria-hidden="true"
                  className="rounded-[2px] ring-1 ring-black/15"
                >
                  <clipPath id="division-uk-clip">
                    <rect width="60" height="42" />
                  </clipPath>
                  <g clipPath="url(#division-uk-clip)">
                    <rect width="60" height="42" fill="#012169" />
                    <path d="M0 0L60 42M60 0L0 42" stroke="#FFFFFF" strokeWidth="8.5" />
                    <path d="M0 0L60 42M60 0L0 42" stroke="#C8102E" strokeWidth="4.2" />
                    <path d="M30 0V42M0 21H60" stroke="#FFFFFF" strokeWidth="14" />
                    <path d="M30 0V42M0 21H60" stroke="#C8102E" strokeWidth="8.4" />
                  </g>
                </svg>
              </button>
            </div>

            <a
              href={buildWhatsAppHref(t(config.titleEn, config.titleId))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[#25D366] px-4 py-2 text-xs font-semibold text-[#052e16] hover:bg-[#1fb858] transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-4 w-4" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
          </div>
        </div>
      </header>

      {/* Catalog Hero Banner */}
      <section className="relative bg-[#071E43] text-white py-14 lg:py-20 overflow-hidden">
        {config.heroImage && (
          <>
            <img
              src={config.heroImage}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#071E43] via-[#071E43]/90 to-[#071E43]/75"
            />
          </>
        )}
        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#13B8C5]">
                <ShieldCheck className="h-4 w-4" />
                <span>{t(config.eyebrowEn, config.eyebrowId)}</span>
              </div>
              <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight [text-wrap:balance]">
                {t(config.titleEn, config.titleId)}
              </h1>
              <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed">
                {t(config.descEn, config.descId)}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href={buildWhatsAppHref(t(config.titleEn, config.titleId))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#25D366] px-5 py-3 text-xs sm:text-sm font-semibold text-[#052e16] hover:bg-[#1fb858] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>
                    {t('Request Quotation via WhatsApp', 'Minta Penawaran via WhatsApp')} (
                    {COMPANY_INFO.whatsapp.display})
                  </span>
                </a>
              </div>
            </div>

            {config.partners.length > 0 && (
              <div className="flex flex-wrap items-center gap-4 shrink-0">
                {config.partners.map((partner) => (
                  <div
                    key={partner.name}
                    className="flex items-center justify-center rounded-lg bg-white px-6 py-5 h-24 sm:h-28 min-w-[160px]"
                  >
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      referrerPolicy="no-referrer"
                      className="max-h-14 sm:max-h-16 w-auto max-w-[180px] object-contain"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Sub-Catalog Switcher Strip */}
      <div className="border-b border-[#071E43]/10 bg-white">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <nav
            aria-label={t('Catalog sections', 'Bagian katalog')}
            className="flex items-center gap-2 overflow-x-auto py-3"
          >
            {CATALOG_ITEMS.map((item) => {
              const isActive = item.slug === slug;
              return (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => onNavigateCatalog(item.slug)}
                  className={`rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#071E43] text-white'
                      : 'text-[#071E43]/70 hover:bg-[#F3F7FB] hover:text-[#071E43]'
                  }`}
                >
                  {t(item.labelEn, item.labelId)}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 bg-[#F3F7FB] py-12 lg:py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 space-y-10">
          {products.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7">
              {products.map((product, idx) => {
                const imgSrc = mediaOverrides[product.imageAssetKey] || config.heroImage;
                const name = t(product.name, product.nameId);
                const summary = t(product.summary, product.summaryId);
                const specs = lang === 'id' ? product.specificationsId : product.specifications;

                return (
                  <Reveal key={product.id} delay={(idx % 4) * 0.05}>
                    <article className="group h-full flex flex-col overflow-hidden rounded-lg border border-[#071E43]/12 bg-white transition-all duration-300 hover:border-[#0756A5]/45 hover:shadow-md">
                      {imgSrc && (
                        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#071E43]">
                          <img
                            src={imgSrc}
                            alt={name}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071E43]/55 via-transparent to-transparent"
                          />
                        </div>
                      )}

                      <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between">
                        <div>
                          <p className="text-xs font-semibold text-[#0756A5]">
                            {t(config.titleEn, config.titleId)}
                          </p>
                          <h2 className="mt-1.5 font-display text-xl font-bold text-[#071E43] group-hover:text-[#0756A5] transition-colors">
                            {name}
                          </h2>
                          <p className="mt-3 text-sm text-[#071E43]/75 leading-relaxed">
                            {summary}
                          </p>
                          <ul className="mt-5 space-y-2 border-t border-[#071E43]/10 pt-4">
                            {specs.map((spec) => (
                              <li
                                key={spec}
                                className="text-xs sm:text-sm text-[#071E43]/80 flex items-start gap-2"
                              >
                                <Check className="h-4 w-4 text-[#0756A5] shrink-0 mt-0.5" />
                                <span>{spec}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-6 pt-4 border-t border-[#071E43]/10">
                          <a
                            href={buildWhatsAppHref(name)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-md bg-[#25D366] px-4 py-2.5 text-xs font-semibold text-[#052e16] hover:bg-[#1fb858] transition-colors"
                          >
                            <MessageCircle className="h-4 w-4" />
                            <span>
                              {t('Inquire via WhatsApp', 'Konsultasi via WhatsApp')}
                            </span>
                          </a>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          )}

          {slug === 'diesel-generator-set' && hualiPartner && (
            <Reveal>
              <div className="overflow-hidden rounded-lg border border-[#071E43]/12 bg-white">
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-4 bg-white border-b lg:border-b-0 lg:border-r border-[#071E43]/10 p-8 sm:p-10 flex flex-col items-center justify-center text-center gap-4">
                    <img
                      src="/assets/aistudio/image_26b6ec96.png"
                      alt={hualiPartner.name}
                      referrerPolicy="no-referrer"
                      className="max-h-32 w-auto object-contain"
                    />
                    <div>
                      <h2 className="font-display text-lg font-bold text-[#071E43]">
                        {hualiPartner.name}
                      </h2>
                      <p className="mt-1 text-xs font-medium text-[#0756A5]">
                        {t(hualiPartner.country, hualiPartner.countryId)}
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-8 p-6 sm:p-10 flex flex-col justify-between gap-6">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-[#0756A5]">
                        {t(hualiPartner.focus, hualiPartner.focusId)}
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-bold text-[#071E43]">
                        {t(
                          'Industrial Diesel Generator Sets & Backup Power Systems',
                          'Diesel Generator Set Industri & Sistem Daya Cadangan'
                        )}
                      </h3>
                      <p className="mt-3 text-sm sm:text-base text-[#071E43]/75 leading-relaxed">
                        {t(hualiPartner.description, hualiPartner.descriptionId)}
                      </p>
                      <ul className="mt-6 space-y-2.5 border-t border-[#071E43]/10 pt-5">
                        {(lang === 'id'
                          ? hualiPartner.highlightsId
                          : hualiPartner.highlights
                        ).map((item) => (
                          <li
                            key={item}
                            className="text-sm text-[#071E43]/85 flex items-start gap-2.5"
                          >
                            <Check className="h-4 w-4 text-[#0756A5] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-5 border-t border-[#071E43]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <p className="text-xs text-[#071E43]/60">
                        {t(
                          'Contact our engineering team for capacity sizing (kVA), technical datasheets, and official quotations.',
                          'Hubungi tim rekayasa kami untuk pemilihan kapasitas (kVA), lembar data teknis, dan penawaran resmi.'
                        )}
                      </p>
                      <a
                        href={buildWhatsAppHref('Diesel Generator Set (Shandong Huali)')}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-md bg-[#25D366] px-5 py-3 text-xs sm:text-sm font-semibold text-[#052e16] hover:bg-[#1fb858] transition-colors whitespace-nowrap shrink-0"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>{t('Consult via WhatsApp', 'Konsultasi via WhatsApp')}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          )}

          {/* Bottom Back Link */}
          <div className="rounded-lg border border-[#071E43]/10 bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#071E43]/70">
            <p className="leading-relaxed">
              {t(
                'Need technical specifications, drawings, or project pricing? Our Jakarta engineering team is ready to assist via WhatsApp or inquiry form.',
                'Membutuhkan spesifikasi teknis, gambar kerja, atau penawaran proyek? Tim rekayasa kami di Jakarta siap membantu melalui WhatsApp atau formulir kontak.'
              )}
            </p>
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 rounded-md border border-[#071E43]/20 px-4 py-2 font-semibold text-[#071E43] hover:bg-[#F3F7FB] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{t('Return to Company Profile', 'Kembali ke Profil Perusahaan')}</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};
