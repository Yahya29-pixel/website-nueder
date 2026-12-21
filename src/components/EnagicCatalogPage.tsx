import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  MessageCircle,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { COMPANY_INFO } from '../data/nuederData';
import {
  ENAGIC_MAIN_PRODUCTS,
  ENAGIC_SUPPLIES,
  EnagicCategory,
  EnagicMachineProduct,
} from '../data/enagicCatalogData';
import { BrandLogo } from './BrandLogo';
import { CATALOG_ITEMS, CatalogSlug } from './DivisionCatalogPage';
import { Reveal } from './MotionPrimitives';

interface EnagicCatalogPageProps {
  onBackHome: () => void;
  onNavigateCatalog?: (slug: CatalogSlug) => void;
}

const CATEGORIES: { value: EnagicCategory; labelEn: string; labelId: string }[] = [
  { value: 'All', labelEn: 'All Products', labelId: 'Semua Produk' },
  { value: 'Water Ionizers', labelEn: 'Water Ionizers', labelId: 'Mesin Ionisasi Air' },
  { value: 'Spa System', labelEn: 'Spa System (Anespa)', labelId: 'Sistem Spa (Anespa)' },
  { value: 'Radiation Shield', labelEn: 'Radiation Shield (emGuarde)', labelId: 'Radiation Shield (emGuarde)' },
  { value: 'Filters & Supplies', labelEn: 'Filters & Supplies', labelId: 'Filter & Perlengkapan' },
];

export const EnagicCatalogPage: React.FC<EnagicCatalogPageProps> = ({
  onBackHome,
  onNavigateCatalog,
}) => {
  const { lang, setLang, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<EnagicCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<EnagicMachineProduct | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const query = searchQuery.trim().toLowerCase();

  const filteredMachines =
    activeCategory === 'Filters & Supplies'
      ? []
      : ENAGIC_MAIN_PRODUCTS.filter((item) => {
          const matchesCat = activeCategory === 'All' || item.category === activeCategory;
          const matchesSearch =
            !query ||
            item.name.toLowerCase().includes(query) ||
            item.subtitle.toLowerCase().includes(query) ||
            item.subtitleId.toLowerCase().includes(query) ||
            item.summary.toLowerCase().includes(query) ||
            item.summaryId.toLowerCase().includes(query);
          return matchesCat && matchesSearch;
        });

  const showSupplies = activeCategory === 'All' || activeCategory === 'Filters & Supplies';
  const filteredSupplies = ENAGIC_SUPPLIES.filter((item) => {
    if (!query) return true;
    return (
      item.name.toLowerCase().includes(query) ||
      item.group.toLowerCase().includes(query) ||
      item.groupId.toLowerCase().includes(query)
    );
  });

  const groupedSupplies = Array.from(
    filteredSupplies.reduce((map, item) => {
      const label = lang === 'id' ? item.groupId : item.group;
      if (!map.has(label)) map.set(label, []);
      map.get(label)!.push(item);
      return map;
    }, new Map<string, typeof ENAGIC_SUPPLIES>())
  );

  const buildWhatsAppHref = (productName: string, price?: string) => {
    const msg =
      lang === 'id'
        ? `Halo PT Nueder Indonesia, saya ingin konsultasi / pemesanan produk resmi Enagic: ${productName}${price ? ` (${price})` : ''}.`
        : `Hello PT Nueder Indonesia, I would like to inquire about official Enagic product: ${productName}${price ? ` (${price})` : ''}.`;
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
                  <clipPath id="enagic-uk-clip">
                    <rect width="60" height="42" />
                  </clipPath>
                  <g clipPath="url(#enagic-uk-clip)">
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
              href={buildWhatsAppHref('Enagic Catalog Consultation')}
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
      <section className="bg-[#071E43] text-white py-14 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#13B8C5]">
                <ShieldCheck className="h-4 w-4" />
                <span>{t('Official Distributor Catalog', 'Katalog Distributor Resmi')}</span>
              </div>
              <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight [text-wrap:balance]">
                {t('Enagic Indonesia Official Product Catalog', 'Katalog Resmi Produk Enagic Indonesia')}
              </h1>
              <p className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed">
                {t(
                  'Complete catalog of Enagic Japan water ionizers, Anespa mineral water spa systems, emGuarde Radiation Shield devices, and genuine replacement filters & maintenance supplies — distributed officially by PT Nueder Indonesia.',
                  'Katalog lengkap mesin ionisasi air Enagic Jepang, sistem spa air mineral Anespa, perangkat Radiation Shield emGuarde, serta filter dan perlengkapan perawatan resmi — didistribusikan oleh PT Nueder Indonesia.'
                )}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href={buildWhatsAppHref('Pemesanan Produk Resmi Enagic')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#25D366] px-5 py-3 text-xs sm:text-sm font-semibold text-[#052e16] hover:bg-[#1fb858] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>
                    {t('Order via WhatsApp', 'Pesan via WhatsApp')} ({COMPANY_INFO.whatsapp.display})
                  </span>
                </a>
              </div>
            </div>

            <div className="flex items-center justify-center rounded-lg bg-white p-6 sm:p-8 shrink-0 lg:w-64">
              <img
                src="/assets/aistudio/image_191553f0.png"
                alt="Enagic official logo"
                referrerPolicy="no-referrer"
                className="max-h-24 w-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sub-Catalog Switcher Strip */}
      {onNavigateCatalog && (
        <div className="border-b border-[#071E43]/10 bg-white">
          <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
            <nav
              aria-label={t('Catalog sections', 'Bagian katalog')}
              className="flex items-center gap-2 overflow-x-auto py-3"
            >
              {CATALOG_ITEMS.map((item) => {
                const isActive = item.slug === 'enagic';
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
      )}

      {/* Filter Toolbar & Search */}
      <main className="flex-1 bg-[#F3F7FB] py-12 lg:py-16">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label={t('Filter Enagic products', 'Saring produk Enagic')}
              className="flex flex-wrap items-center gap-1.5 rounded-lg border border-[#071E43]/10 bg-white p-1.5"
            >
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.value;
                return (
                  <button
                    key={cat.value}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat.value)}
                    className={`rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#071E43] text-white'
                        : 'text-[#071E43]/75 hover:bg-[#F3F7FB] hover:text-[#071E43]'
                    }`}
                  >
                    {t(cat.labelEn, cat.labelId)}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#071E43]/45" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('Search model or filter...', 'Cari model atau filter...')}
                className="w-full rounded-md border border-[#071E43]/15 bg-white pl-9 pr-3 py-2.5 text-xs text-[#071E43] placeholder:text-[#071E43]/45 focus:border-[#0756A5] focus:outline-none focus:ring-2 focus:ring-[#0756A5]/15"
              />
            </div>
          </div>

          {/* Main Equipment Cards */}
          {filteredMachines.length > 0 && (
            <section>
              <div className="mb-6">
                <h2 className="font-display text-2xl font-bold text-[#071E43]">
                  {t('Main Units & Systems', 'Unit Utama & Sistem')}
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-[#071E43]/65">
                  {t(
                    'Official PT Enagic Indonesia pricing (including tax & registration fee). Prices may change per official policy.',
                    'Harga resmi PT Enagic Indonesia (termasuk PPN & biaya registrasi). Harga dapat berubah sewaktu-waktu sesuai kebijakan resmi.'
                  )}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
                {filteredMachines.map((product, idx) => (
                  <Reveal key={product.id} delay={(idx % 6) * 0.04}>
                    <article className="group h-full flex flex-col overflow-hidden rounded-lg border border-[#071E43]/12 bg-white transition-all duration-300 hover:border-[#0756A5]/45 hover:shadow-md">
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className={`relative aspect-[4/3] w-full overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0756A5] ${
                          product.isOfficialPhoto ? 'bg-white' : 'bg-[#F3F7FB]'
                        }`}
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          referrerPolicy="no-referrer"
                          className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.04] ${
                            product.isOfficialPhoto
                              ? 'object-contain p-3'
                              : 'object-cover object-center'
                          }`}
                        />
                      </button>

                      <div className="flex-1 p-6 flex flex-col justify-between">
                        <div>
                          <p className="text-xs font-semibold text-[#0756A5]">
                            {product.category}
                            {product.plates ? ` · ${product.plates}` : ''}
                          </p>
                          <h3 className="mt-1.5 font-display text-lg font-bold text-[#071E43] group-hover:text-[#0756A5] transition-colors">
                            {product.name}
                          </h3>
                          <p className="mt-1 text-xs font-medium text-[#071E43]/60">
                            {t(product.subtitle, product.subtitleId)}
                          </p>
                          <p className="mt-3 text-sm text-[#071E43]/75 leading-relaxed">
                            {t(product.summary, product.summaryId)}
                          </p>
                        </div>

                        <div className="mt-6 pt-4 border-t border-[#071E43]/10 space-y-3">
                          <div>
                            <p className="font-mono text-xl font-bold text-[#071E43] tabular-nums">
                              {product.priceFormatted}
                            </p>
                            <p className="text-[11px] text-[#071E43]/55">
                              {t(product.priceNote, product.priceNoteId)}
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <a
                              href={buildWhatsAppHref(product.name, product.priceFormatted)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-md bg-[#25D366] px-3.5 py-2.5 text-xs font-semibold text-[#052e16] hover:bg-[#1fb858] transition-colors"
                            >
                              <MessageCircle className="h-3.5 w-3.5" />
                              <span>{t('Order via WA', 'Pesan via WA')}</span>
                            </a>
                            <button
                              type="button"
                              onClick={() => setSelectedProduct(product)}
                              className="inline-flex items-center justify-center rounded-md border border-[#071E43]/20 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#071E43] hover:bg-[#F3F7FB] transition-colors cursor-pointer"
                            >
                              {t('Details', 'Detail')}
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </section>
          )}

          {/* Genuine Filters, Cartridges & Accessories Price Schedule */}
          {showSupplies && groupedSupplies.length > 0 && (
            <section className="space-y-6">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#071E43]">
                  {t(
                    'Replacement Filters, Cartridges & Accessories',
                    'Filter Pengganti, Kartrid & Perlengkapan Resmi'
                  )}
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-[#071E43]/65">
                  {t(
                    'Official Enagic Indonesia spare parts, deep cleaning services, hoses, and maintenance kits.',
                    'Suku cadang resmi Enagic Indonesia, layanan deep cleaning, selang, dan perlengkapan perawatan.'
                  )}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {groupedSupplies.map(([groupTitle, items]) => (
                  <div
                    key={groupTitle}
                    className="overflow-hidden rounded-lg border border-[#071E43]/12 bg-white"
                  >
                    <div className="border-b border-[#071E43]/10 bg-[#071E43] px-5 py-3.5">
                      <h3 className="font-display text-sm font-bold text-white">{groupTitle}</h3>
                    </div>
                    <ul className="divide-y divide-[#071E43]/8">
                      {items.map((supply) => (
                        <li
                          key={supply.id}
                          className="flex items-center justify-between gap-4 px-5 py-3.5 hover:bg-[#F3F7FB]/70 transition-colors"
                        >
                          <span className="text-xs sm:text-sm font-medium text-[#071E43]">
                            {supply.name}
                          </span>
                          <div className="flex items-center gap-3 shrink-0">
                            <span className="font-mono text-xs sm:text-sm font-semibold text-[#071E43] tabular-nums">
                              {supply.priceFormatted}
                            </span>
                            <a
                              href={buildWhatsAppHref(supply.name, supply.priceFormatted)}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${t('Order', 'Pesan')} ${supply.name}`}
                              className="inline-flex h-7 w-7 items-center justify-center rounded bg-[#25D366]/15 text-[#15803d] hover:bg-[#25D366] hover:text-[#052e16] transition-colors"
                            >
                              <MessageCircle className="h-3.5 w-3.5" />
                            </a>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}

          {filteredMachines.length === 0 && groupedSupplies.length === 0 && (
            <div className="rounded-lg border border-[#071E43]/12 bg-white p-12 text-center">
              <p className="text-sm font-semibold text-[#071E43]">
                {t(
                  'No matching Enagic products found.',
                  'Tidak ada produk Enagic yang sesuai dengan pencarian.'
                )}
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  setSearchQuery('');
                }}
                className="mt-4 rounded-md bg-[#071E43] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0756A5] transition-colors cursor-pointer"
              >
                {t('Reset Filters', 'Reset Filter')}
              </button>
            </div>
          )}

          {/* Reference Notice */}
          <div className="rounded-lg border border-[#071E43]/10 bg-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#071E43]/70">
            <p className="leading-relaxed">
              {t(
                'Official PT Enagic Indonesia product catalog. Prices and stock availability may change without prior notice.',
                'Katalog produk resmi PT Enagic Indonesia. Harga dan ketersediaan stok dapat berubah sewaktu-waktu sesuai kebijakan perusahaan.'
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

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProduct.name}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071E43]/80 backdrop-blur-xs p-4 sm:p-6"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-lg bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#071E43]/10 px-6 py-4">
              <div>
                <p className="text-xs font-semibold text-[#0756A5]">{selectedProduct.category}</p>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#071E43]">
                  {selectedProduct.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label={t('Close product detail', 'Tutup detail produk')}
                className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#071E43]/70 hover:bg-[#F3F7FB] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2">
              <div
                className={`aspect-[4/3] md:aspect-auto overflow-hidden flex items-center justify-center ${
                  selectedProduct.isOfficialPhoto ? 'bg-white p-6' : 'bg-[#F3F7FB]'
                }`}
              >
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  referrerPolicy="no-referrer"
                  className={`h-full w-full ${
                    selectedProduct.isOfficialPhoto
                      ? 'object-contain'
                      : 'object-cover object-center'
                  }`}
                />
              </div>

              <div className="p-6 flex flex-col justify-between space-y-5">
                <div>
                  <p className="text-xs font-medium text-[#071E43]/60">
                    {t(selectedProduct.subtitle, selectedProduct.subtitleId)}
                  </p>
                  <p className="mt-2 font-mono text-2xl font-bold text-[#071E43] tabular-nums">
                    {selectedProduct.priceFormatted}
                  </p>
                  <p className="text-[11px] text-[#071E43]/55">
                    {t(selectedProduct.priceNote, selectedProduct.priceNoteId)}
                  </p>
                  <p className="mt-4 text-sm text-[#071E43]/80 leading-relaxed">
                    {t(selectedProduct.summary, selectedProduct.summaryId)}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#071E43]/10 pt-4">
                    {(lang === 'id' ? selectedProduct.specsId : selectedProduct.specs).map(
                      (spec) => (
                        <li
                          key={spec}
                          className="text-xs text-[#071E43]/80 flex items-start gap-2"
                        >
                          <Check className="h-3.5 w-3.5 text-[#0756A5] shrink-0 mt-0.5" />
                          <span>{spec}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>

                <a
                  href={buildWhatsAppHref(selectedProduct.name, selectedProduct.priceFormatted)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#25D366] px-5 py-3 text-xs sm:text-sm font-semibold text-[#052e16] hover:bg-[#1fb858] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>
                    {t('Order / Consult via WhatsApp', 'Pesan / Konsultasi via WhatsApp')}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
