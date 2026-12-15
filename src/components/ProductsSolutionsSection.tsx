import React from 'react';
import { ArrowUpRight, Upload } from 'lucide-react';
import { useAssets } from '../context/AssetContext';
import { GENERATED_IMAGES, PRODUCTS } from '../data/nuederData';
import { ProductCategory, ProductItem } from '../types/nueder';
import { Reveal } from './MotionPrimitives';

interface ProductsSolutionsSectionProps {
  activeCategory: ProductCategory;
  onSelectCategory: (category: ProductCategory) => void;
  onRequestInquiry: (productName: string) => void;
}

const CATEGORIES: ProductCategory[] = [
  'All',
  'Water Treatment',
  'Medical Device — Enagic',
  'Building Automation',
  'Vertical Transportation',
];

const ProductVisualFrame: React.FC<{
  product: ProductItem;
  uploadedSrc?: string;
  onOpenAdmin: () => void;
}> = ({ product, uploadedSrc, onOpenAdmin }) => {
  if (uploadedSrc) {
    return (
      <img
        src={uploadedSrc}
        alt={product.name}
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
      />
    );
  }

  // Use generated thematic engineering photography for Water Treatment / Vertical Transportation headers if appropriate
  if (product.id === 'wt-ro' || product.id === 'wt-plant') {
    return (
      <img
        src={GENERATED_IMAGES.waterTreatment}
        alt={`${product.name} industrial engineering reference`}
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
      />
    );
  }

  if (product.id === 'vt-passenger-elevator' || product.id === 'vt-escalator') {
    return (
      <img
        src={GENERATED_IMAGES.verticalTransport}
        alt={`${product.name} architectural system reference`}
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
      />
    );
  }

  // Clean technical schematic card with upload slot for products awaiting official photos
  const isEnagic = product.category === 'Medical Device — Enagic';
  const isBas = product.category === 'Building Automation';

  return (
    <div
      className={`relative h-full w-full flex flex-col justify-between p-5 ${
        isEnagic
          ? 'bg-gradient-to-br from-[#071E43] to-[#0756A5] text-white'
          : isBas
          ? 'bg-[#F3F7FB] text-[#071E43]'
          : 'bg-[#071E43] text-white'
      }`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 320 200"
        className={`absolute inset-0 h-full w-full ${
          isBas ? 'text-[#0756A5]/12' : 'text-[#13B8C5]/20'
        }`}
        fill="none"
      >
        <circle cx="260" cy="40" r="68" stroke="currentColor" strokeWidth="1" />
        <rect x="24" y="34" width="140" height="110" rx="4" stroke="currentColor" strokeWidth="1" />
        <line x1="24" y1="64" x2="164" y2="64" stroke="currentColor" strokeWidth="1" />
        <circle cx="48" cy="112" r="14" stroke="currentColor" strokeWidth="1" />
        <circle cx="96" cy="112" r="14" stroke="currentColor" strokeWidth="1" />
      </svg>

      <div className="relative z-10 flex items-center justify-between gap-2">
        <span
          className={`text-[11px] font-mono uppercase tracking-wider ${
            isBas ? 'text-[#0756A5]' : 'text-[#13B8C5]'
          }`}
        >
          {product.partner || product.category}
        </span>
        <button
          type="button"
          onClick={onOpenAdmin}
          className={`inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
            isBas
              ? 'bg-white text-[#071E43] border border-[#071E43]/15 hover:bg-[#071E43] hover:text-white'
              : 'bg-white/10 text-white border border-white/20 hover:bg-white/20'
          }`}
        >
          <Upload className="h-3 w-3" />
          <span>Upload Photo</span>
        </button>
      </div>

      <div className="relative z-10">
        <p className="font-display text-sm font-semibold opacity-90">
          Technical Product Specification
        </p>
      </div>
    </div>
  );
};

export const ProductsSolutionsSection: React.FC<ProductsSolutionsSectionProps> = ({
  activeCategory,
  onSelectCategory,
  onRequestInquiry,
}) => {
  const { mediaOverrides, setIsAdminModalOpen } = useAssets();

  const filteredProducts =
    activeCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  const showEnagicSpotlight =
    activeCategory === 'All' || activeCategory === 'Medical Device — Enagic';

  const enagicFeatured = PRODUCTS.filter(
    (p) => p.category === 'Medical Device — Enagic' && p.featured
  );

  const regularProducts = showEnagicSpotlight
    ? filteredProducts.filter(
        (p) => !(p.category === 'Medical Device — Enagic' && p.featured)
      )
    : filteredProducts;

  return (
    <section id="solutions" className="bg-[#F3F7FB] py-20 lg:py-28 border-y border-[#071E43]/8">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
          <Reveal>
            <p className="text-xs font-semibold tracking-widest uppercase text-[#0756A5]">
              Products &amp; Solutions Catalog
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#071E43] [text-wrap:balance]">
              Engineered Systems &amp; Technology Solutions
            </h2>
          </Reveal>

          {/* Interactive Category Filter Bar */}
          <Reveal delay={0.1}>
            <div
              role="tablist"
              aria-label="Filter products and solutions by category"
              className="flex flex-wrap items-center gap-1.5 rounded-lg border border-[#071E43]/10 bg-white p-1.5"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onSelectCategory(category)}
                    className={`rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#071E43] text-white'
                        : 'text-[#071E43]/75 hover:bg-[#F3F7FB] hover:text-[#071E43]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Enagic Japan Strategic Spotlight */}
        {showEnagicSpotlight && (
          <Reveal className="mb-10">
            <div className="overflow-hidden rounded-lg border border-[#071E43]/12 bg-white">
              <div className="border-b border-[#071E43]/10 bg-[#071E43] px-6 py-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold tracking-widest uppercase text-[#13B8C5]">
                    Medical Device — Enagic Japan
                  </p>
                  <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-white">
                    Authorized Enagic Water Ionization &amp; Filtration Collaboration
                  </h3>
                </div>
                <p className="text-xs text-white/75 max-w-md">
                  PT Nueder Indonesia collaborates with Enagic, a Japanese manufacturer specializing
                  in advanced water treatment and ionization technology.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#071E43]/10">
                {enagicFeatured.map((item) => {
                  const uploaded = mediaOverrides[item.imageAssetKey];
                  return (
                    <article key={item.id} className="group p-6 sm:p-8 flex flex-col justify-between gap-6">
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
                        <div className="sm:col-span-5 aspect-square overflow-hidden rounded-md border border-[#071E43]/10 bg-[#F3F7FB]">
                          <ProductVisualFrame
                            product={item}
                            uploadedSrc={uploaded}
                            onOpenAdmin={() => setIsAdminModalOpen(true)}
                          />
                        </div>
                        <div className="sm:col-span-7">
                          <p className="text-xs font-semibold uppercase tracking-wider text-[#0756A5]">
                            {item.partner}
                          </p>
                          <h4 className="mt-1 font-display text-xl font-bold text-[#071E43]">
                            {item.name}
                          </h4>
                          <p className="mt-2.5 text-sm text-[#071E43]/75 leading-relaxed">
                            {item.summary}
                          </p>
                          <ul className="mt-4 space-y-1.5 border-t border-[#071E43]/8 pt-3.5">
                            {item.specifications.map((spec) => (
                              <li
                                key={spec}
                                className="text-xs text-[#071E43]/80 flex items-start gap-2"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-1.5 h-1 w-2.5 bg-[#13B8C5] shrink-0"
                                />
                                <span>{spec}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-[#071E43]/8 pt-4">
                        <span className="text-xs text-[#071E43]/60">
                          Commercial &amp; institutional supply available
                        </span>
                        <button
                          type="button"
                          onClick={() => onRequestInquiry(item.name)}
                          className="inline-flex items-center gap-1.5 rounded-md bg-[#071E43] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0756A5] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <span>Inquire Product</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </Reveal>
        )}

        {/* Catalog Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {regularProducts.map((product, idx) => {
            const uploaded = mediaOverrides[product.imageAssetKey];
            return (
              <Reveal key={product.id} delay={(idx % 6) * 0.04}>
                <article className="group h-full flex flex-col overflow-hidden rounded-lg border border-[#071E43]/10 bg-white transition-all duration-300 hover:border-[#0756A5]/35 hover:shadow-md">
                  <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#071E43]/8">
                    <ProductVisualFrame
                      product={product}
                      uploadedSrc={uploaded}
                      onOpenAdmin={() => setIsAdminModalOpen(true)}
                    />
                  </div>

                  <div className="flex-1 p-6 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-medium text-[#0756A5]">
                        {product.category}
                        {product.partner ? ` · ${product.partner}` : ''}
                      </p>
                      <h3 className="mt-1.5 font-display text-lg font-bold text-[#071E43]">
                        {product.name}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#071E43]/75 leading-relaxed">
                        {product.summary}
                      </p>

                      <ul className="mt-4 space-y-1.5 border-t border-[#071E43]/8 pt-3.5">
                        {product.specifications.map((spec) => (
                          <li
                            key={spec}
                            className="text-xs text-[#071E43]/75 flex items-start gap-2"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1 w-2 bg-[#087FC0] shrink-0"
                            />
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#071E43]/8 flex justify-end">
                      <button
                        type="button"
                        onClick={() => onRequestInquiry(product.name)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0756A5] hover:text-[#071E43] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>Request Specification &amp; Inquiry</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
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
