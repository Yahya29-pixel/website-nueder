import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface NavLinkItem {
  label: string;
  href: string;
}

const PRIMARY_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Our Business', href: '#business' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Projects', href: '#projects' },
];

const MORE_LINKS: NavLinkItem[] = [
  { label: 'Our Clients', href: '#clients' },
  { label: 'Global Partnership', href: '#partnerships' },
  { label: 'International Experience', href: '#international' },
  { label: 'Documentation', href: '#documentation' },
  { label: 'Company Legality', href: '#legality' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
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
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavigate = (href: string) => {
    setMobileOpen(false);
    setMoreOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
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
      <div className="mx-auto flex h-16 sm:h-[72px] max-w-[1320px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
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
          aria-label="Primary Navigation"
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
              {item.label}
            </a>
          ))}

          {/* More Dropdown for Clients, Global Partnership, Documentation, Legality */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-expanded={moreOpen}
              className={`inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap shrink-0 py-1 transition-colors cursor-pointer ${
                scrolled
                  ? 'text-[#071E43]/80 hover:text-[#0756A5]'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              <span>Credentials</span>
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
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: Single Primary Action CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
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
            Contact Us
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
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
            aria-label="Mobile Navigation"
            className="mx-auto max-w-[1320px] px-4 py-4 grid grid-cols-1 gap-1"
          >
            {[...PRIMARY_LINKS, ...MORE_LINKS, { label: 'Contact Us', href: '#contact' }].map(
              (item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavigate(item.href);
                  }}
                  className="flex min-h-[44px] items-center rounded-md px-3 py-2 text-sm font-medium text-[#071E43]/90 hover:bg-[#F3F7FB] hover:text-[#0756A5] transition-colors"
                >
                  {item.label}
                </a>
              )
            )}
          </nav>
        </div>
      )}
    </header>
  );
};
