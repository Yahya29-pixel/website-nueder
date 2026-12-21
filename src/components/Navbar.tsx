import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BrandLogo } from './BrandLogo';
import { CATALOG_ITEMS, CatalogSlug } from './DivisionCatalogPage';

interface NavLinkItem {
  labelEn: string;
  labelId: string;
  href: string;
}

const PRIMARY_LINKS: NavLinkItem[] = [
  { labelEn: 'Home', labelId: 'Beranda', href: '#home' },
  { labelEn: 'About Us', labelId: 'Tentang Kami', href: '#about' },
  { labelEn: 'Our Business', labelId: 'Bisnis Kami', href: '#business' },
  { labelEn: 'Projects', labelId: 'Proyek', href: '#projects' },
];

const MORE_LINKS: NavLinkItem[] = [
  { labelEn: 'Our Clients', labelId: 'Klien Kami', href: '#clients' },
  { labelEn: 'Global Partnership', labelId: 'Kemitraan Global', href: '#partnerships' },
  { labelEn: 'International Experience', labelId: 'Pengalaman Internasional', href: '#international' },
  { labelEn: 'Company Legality', labelId: 'Legalitas Perusahaan', href: '#legality' },
];

interface NavbarProps {
  onOpenCatalog?: (slug: CatalogSlug) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCatalog }) => {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const catalogDropdownRef = useRef<HTMLDivElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (catalogDropdownRef.current && !catalogDropdownRef.current.contains(target)) {
        setCatalogOpen(false);
      }
      if (dropdownRef.current && !dropdownRef.current.contains(target)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavigate = (href: string) => {
    setMobileOpen(false);
    setCatalogOpen(false);
    setMoreOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCatalog = (slug: CatalogSlug, hash: string) => {
    setMobileOpen(false);
    setCatalogOpen(false);
    setMoreOpen(false);
    if (onOpenCatalog) {
      onOpenCatalog(slug);
    } else {
      window.location.hash = hash;
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#071E43]/10 shadow-xs'
          : 'bg-[#071E43]/95 backdrop-blur-md border-b border-white/10'
      }`}
    >
      <div className="mx-auto flex h-16 sm:h-[72px] max-w-[1320px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Title */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavigate('#home');
          }}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13B8C5] rounded-sm"
          aria-label="PT Nueder Indonesia Home"
        >
          <BrandLogo variant={scrolled ? 'dark' : 'light'} />
        </a>

        {/* Zone 2: Primary Single-Line Navigation Links */}
        <nav
          aria-label={t('Primary Navigation', 'Navigasi Utama')}
          className="hidden lg:flex items-center gap-6"
        >
          {PRIMARY_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavigate(item.href);
              }}
              className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 hover:after:w-full after:transition-all after:duration-200 ${
                scrolled
                  ? 'text-[#071E43]/80 hover:text-[#0756A5] after:bg-[#0756A5]'
                  : 'text-white/85 hover:text-white after:bg-[#13B8C5]'
              }`}
            >
              {t(item.labelEn, item.labelId)}
            </a>
          ))}

          {/* Catalog Dropdown */}
          <div className="relative" ref={catalogDropdownRef}>
            <button
              type="button"
              onClick={() => {
                setCatalogOpen((prev) => !prev);
                setMoreOpen(false);
              }}
              aria-expanded={catalogOpen}
              className={`inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
                scrolled
                  ? 'text-[#071E43]/80 hover:text-[#0756A5]'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              <span>{t('Catalog', 'Katalog')}</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  catalogOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {catalogOpen && (
              <div className="absolute right-0 mt-3 w-72 rounded-lg border border-[#071E43]/10 bg-white py-2 shadow-lg">
                {CATALOG_ITEMS.map((item) => (
                  <a
                    key={item.slug}
                    href={item.hash}
                    onClick={(e) => {
                      e.preventDefault();
                      handleSelectCatalog(item.slug, item.hash);
                    }}
                    className="block px-4 py-2.5 text-sm font-medium text-[#071E43]/85 hover:bg-[#F3F7FB] hover:text-[#0756A5] transition-colors whitespace-nowrap"
                  >
                    {t(item.labelEn, item.labelId)}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* More Dropdown for Clients, Global Partnership, International Experience, Legality */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => {
                setMoreOpen((prev) => !prev);
                setCatalogOpen(false);
              }}
              aria-expanded={moreOpen}
              className={`inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
                scrolled
                  ? 'text-[#071E43]/80 hover:text-[#0756A5]'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              <span>{t('Credentials', 'Kredensial')}</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  moreOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {moreOpen && (
              <div className="absolute right-0 mt-3 w-60 rounded-lg border border-[#071E43]/10 bg-white py-2 shadow-lg">
                {MORE_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigate(link.href);
                    }}
                    className="block px-4 py-2.5 text-sm font-medium text-[#071E43]/85 hover:bg-[#F3F7FB] hover:text-[#0756A5] transition-colors whitespace-nowrap"
                  >
                    {t(link.labelEn, link.labelId)}
                  </a>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: Language Switcher + Primary Action CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            role="group"
            aria-label={t('Language selection', 'Pilihan bahasa')}
            className={`inline-flex items-center rounded-md border p-0.5 text-xs font-semibold ${
              scrolled
                ? 'border-[#071E43]/15 bg-[#F3F7FB]'
                : 'border-white/20 bg-white/5'
            }`}
          >
            <button
              type="button"
              onClick={() => setLang('id')}
              aria-pressed={lang === 'id'}
              aria-label="Bahasa Indonesia"
              title="Bahasa Indonesia"
              className={`inline-flex items-center justify-center rounded px-2 py-1.5 transition-all cursor-pointer ${
                lang === 'id'
                  ? scrolled
                    ? 'bg-[#071E43] opacity-100'
                    : 'bg-[#13B8C5] opacity-100'
                  : 'opacity-55 hover:opacity-100'
              }`}
            >
              <svg
                width="20"
                height="14"
                viewBox="0 0 60 42"
                fill="none"
                aria-hidden="true"
                className="rounded-[2px] ring-1 ring-black/15 shrink-0"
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
                lang === 'en'
                  ? scrolled
                    ? 'bg-[#071E43] opacity-100'
                    : 'bg-[#13B8C5] opacity-100'
                  : 'opacity-55 hover:opacity-100'
              }`}
            >
              <svg
                width="20"
                height="14"
                viewBox="0 0 60 42"
                fill="none"
                aria-hidden="true"
                className="rounded-[2px] ring-1 ring-black/15 shrink-0"
              >
                <clipPath id="nueder-uk-clip">
                  <rect width="60" height="42" />
                </clipPath>
                <g clipPath="url(#nueder-uk-clip)">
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
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavigate('#contact');
            }}
            className={`hidden sm:inline-flex items-center justify-center rounded-md px-5 py-2.5 text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13B8C5] ${
              scrolled
                ? 'bg-[#071E43] text-white hover:bg-[#0756A5]'
                : 'bg-[#13B8C5] text-[#071E43] hover:bg-white'
            }`}
          >
            {t('Contact Us', 'Hubungi Kami')}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t('Close navigation menu', 'Tutup menu navigasi') : t('Open navigation menu', 'Buka menu navigasi')}
            aria-expanded={mobileOpen}
            className={`lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-md transition-colors cursor-pointer ${
              scrolled
                ? 'text-[#071E43] hover:bg-[#F3F7FB]'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Interactive Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#071E43]/10 bg-white text-[#071E43]">
          <nav
            aria-label={t('Mobile Navigation', 'Navigasi Seluler')}
            className="mx-auto max-w-[1320px] px-4 py-4 grid grid-cols-1 gap-1"
          >
            {PRIMARY_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate(item.href);
                }}
                className="flex min-h-[44px] items-center rounded-md px-3 py-2 text-sm font-medium text-[#071E43]/90 hover:bg-[#F3F7FB] hover:text-[#0756A5] transition-colors"
              >
                {t(item.labelEn, item.labelId)}
              </a>
            ))}

            {/* Catalog sub-menu in mobile drawer */}
            <div className="py-1 border-y border-[#071E43]/8 my-1">
              <p className="px-3 pt-1.5 pb-1 text-xs font-semibold uppercase tracking-wider text-[#0756A5]">
                {t('Catalog', 'Katalog')}
              </p>
              {CATALOG_ITEMS.map((item) => (
                <a
                  key={item.slug}
                  href={item.hash}
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelectCatalog(item.slug, item.hash);
                  }}
                  className="flex min-h-[40px] items-center rounded-md pl-6 pr-3 py-2 text-sm font-medium text-[#071E43]/85 hover:bg-[#F3F7FB] hover:text-[#0756A5] transition-colors"
                >
                  {t(item.labelEn, item.labelId)}
                </a>
              ))}
            </div>

            {[
              ...MORE_LINKS,
              { labelEn: 'Contact Us', labelId: 'Hubungi Kami', href: '#contact' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate(item.href);
                }}
                className="flex min-h-[44px] items-center rounded-md px-3 py-2 text-sm font-medium text-[#071E43]/90 hover:bg-[#F3F7FB] hover:text-[#0756A5] transition-colors"
              >
                {t(item.labelEn, item.labelId)}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
