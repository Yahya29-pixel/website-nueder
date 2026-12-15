import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { COMPANY_INFO, GENERATED_IMAGES } from '../data/nuederData';
import { AnimatedCounter } from './MotionPrimitives';

export const HeroSection: React.FC = () => {
  const { scrollY } = useScroll();
  const backgroundY = useTransform(scrollY, [0, 700], [0, 90]);

  const scrollToSection = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative bg-[#071E43] text-white overflow-hidden">
      {/* Main Hero Canvas */}
      <div className="relative min-h-[640px] lg:min-h-[760px] flex items-center">
        {/* Background Image with Subtle Parallax */}
        <motion.div
          style={{ y: backgroundY }}
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
        >
          <img
            src={GENERATED_IMAGES.hero}
            alt="Modern glass skyscrapers and urban infrastructure representing engineering excellence"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center opacity-55 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071E43] via-[#071E43]/85 to-[#071E43]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#071E43] via-transparent to-[#071E43]/60" />
        </motion.div>

        {/* Subtle Architectural Grid Overlay & Animated Accent Line */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <div
            className="h-full w-full opacity-[0.06]"
            style={{
              backgroundImage:
                'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
              backgroundSize: '72px 72px',
            }}
          />
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 1.1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="origin-left absolute top-28 left-0 h-[1px] w-2/3 bg-gradient-to-r from-[#13B8C5]/70 via-[#087FC0]/40 to-transparent"
          />
        </div>

        {/* Hero Foreground Content */}
        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-sm font-medium tracking-wider text-[#13B8C5] uppercase mb-5"
            >
              {COMPANY_INFO.name} · Jakarta, Indonesia · Est. {COMPANY_INFO.established}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-3xl sm:text-5xl lg:text-[56px] font-bold leading-[1.1] tracking-tight text-white [text-wrap:balance]"
            >
              ENGINEERING THE FUTURE THROUGH INTEGRATED SOLUTIONS
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-base sm:text-lg lg:text-xl text-white/85 leading-relaxed max-w-2xl"
            >
              PT Nueder Indonesia delivers integrated engineering, advanced technology, and
              infrastructure solutions across multiple industries.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <button
                type="button"
                onClick={() => scrollToSection('#solutions')}
                className="inline-flex items-center gap-2.5 rounded-md bg-[#13B8C5] px-6 py-3.5 text-sm font-semibold text-[#071E43] hover:bg-white transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Explore Our Solutions</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('#contact')}
                className="inline-flex items-center gap-2 rounded-md border border-white/30 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/15 hover:border-white/60 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13B8C5]"
              >
                <span>Contact Our Team</span>
              </button>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.button
          type="button"
          onClick={() => scrollToSection('#about')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          aria-label="Scroll to About Us section"
          className="hidden sm:inline-flex flex-col items-center gap-1.5 absolute bottom-6 left-1/2 -translate-x-1/2 text-white/65 hover:text-[#13B8C5] transition-colors cursor-pointer"
        >
          <span className="text-[11px] font-medium tracking-widest uppercase">Scroll</span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          >
            <ChevronDown className="h-4 w-4" />
          </motion.span>
        </motion.button>
      </div>

      {/* Verified Corporate Proof Strip directly below Hero Fold */}
      <div className="border-t border-white/10 bg-[#071E43]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            <div className="py-6 sm:py-7 pr-4 lg:pr-8">
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                <AnimatedCounter target={2005} />
              </p>
              <p className="mt-1 text-xs sm:text-sm text-white/70">
                Established January 28, 2005
              </p>
            </div>
            <div className="py-6 sm:py-7 pl-4 lg:px-8">
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#13B8C5] tabular-nums">
                <AnimatedCounter target={5} />
              </p>
              <p className="mt-1 text-xs sm:text-sm text-white/70">
                Integrated Core Business Units
              </p>
            </div>
            <div className="py-6 sm:py-7 pr-4 lg:px-8">
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                <AnimatedCounter target={94} />
              </p>
              <p className="mt-1 text-xs sm:text-sm text-white/70">
                Solar Power Sites Commissioned Nationwide
              </p>
            </div>
            <div className="py-6 sm:py-7 pl-4 lg:pl-8">
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                <AnimatedCounter target={26} suffix="+" />
              </p>
              <p className="mt-1 text-xs sm:text-sm text-white/70">
                Enterprise, Utility & Institutional Clients
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
