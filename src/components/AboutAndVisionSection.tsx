import React from 'react';
import { motion } from 'motion/react';
import { COMPANY_INFO, GENERATED_IMAGES } from '../data/nuederData';
import { ImageReveal, Reveal } from './MotionPrimitives';

export const AboutAndVisionSection: React.FC = () => {
  return (
    <>
      {/* SECTION D: ABOUT US */}
      <section id="about" className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            {/* Left Column: Narrative & Key Facts */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <Reveal>
                  <p className="text-xs font-semibold tracking-widest uppercase text-[#0756A5]">
                    About PT Nueder Indonesia
                  </p>
                  <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#071E43] [text-wrap:balance]">
                    Building Trust Through Engineering Excellence
                  </h2>
                </Reveal>

                <Reveal delay={0.1}>
                  <div className="mt-6 space-y-4 text-[15px] sm:text-base text-[#071E43]/80 leading-relaxed">
                    <p>
                      PT Nueder Indonesia was established on{' '}
                      <strong className="font-semibold text-[#071E43]">January 28, 2005</strong> by
                      three key personnel committed to addressing increasingly complex industrial
                      and infrastructure demands across Indonesia.
                    </p>
                    <p>
                      Supported by a multidisciplinary engineering team, we integrate technical design,
                      precise cost estimation, global procurement, installation, and project
                      commissioning tailored to each client&apos;s operational specifications.
                    </p>
                    <p>
                      Through our <strong className="font-semibold text-[#071E43]">value engineering</strong>{' '}
                      methodology, PT Nueder Indonesia bridges client objectives with international
                      engineering standards, cost efficiency, and durable execution quality.
                    </p>
                  </div>
                </Reveal>
              </div>

              {/* Clean Structured Factual Table (No Pills, Hairline Dividers) */}
              <Reveal delay={0.18}>
                <dl className="mt-10 border-t border-[#071E43]/12 divide-y divide-[#071E43]/12">
                  <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#0756A5]">
                      Established
                    </dt>
                    <dd className="sm:col-span-2 text-sm font-semibold text-[#071E43] font-mono tabular-nums">
                      {COMPANY_INFO.established}
                    </dd>
                  </div>
                  <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#0756A5]">
                      Business Focus
                    </dt>
                    <dd className="sm:col-span-2 text-sm font-medium text-[#071E43]">
                      {COMPANY_INFO.businessFocus}
                    </dd>
                  </div>
                  <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#0756A5]">
                      Experience
                    </dt>
                    <dd className="sm:col-span-2 text-sm font-medium text-[#071E43]">
                      {COMPANY_INFO.experience}
                    </dd>
                  </div>
                </dl>
              </Reveal>
            </div>

            {/* Right Column: Corporate Building Visual */}
            <div className="lg:col-span-6">
              <ImageReveal className="h-full">
                <div className="relative h-full min-h-[340px] lg:min-h-[480px] overflow-hidden rounded-lg border border-[#071E43]/10 bg-[#F3F7FB]">
                  <img
                    src={GENERATED_IMAGES.jakartaOffice}
                    alt="Modern corporate commercial architecture in Sudirman Central Business District, Jakarta"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071E43]/90 via-[#071E43]/45 to-transparent p-6 sm:p-8">
                    <p className="text-xs font-medium tracking-wider uppercase text-[#13B8C5]">
                      Jakarta Headquarters
                    </p>
                    <p className="mt-1 text-sm sm:text-base font-medium text-white">
                      {COMPANY_INFO.office.building} · {COMPANY_INFO.office.street}
                    </p>
                  </div>
                </div>
              </ImageReveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION E: VISION & MISSION */}
      <section
        id="vision-mission"
        className="relative bg-[#071E43] text-white py-20 lg:py-28 overflow-hidden"
      >
        {/* Subtle Engineering Blueprint SVG Background */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 600"
          className="pointer-events-none absolute right-0 top-0 h-full w-auto opacity-[0.07] text-[#13B8C5]"
          fill="none"
        >
          <circle cx="960" cy="300" r="240" stroke="currentColor" strokeWidth="1" />
          <circle cx="960" cy="300" r="340" stroke="currentColor" strokeWidth="0.8" strokeDasharray="6 6" />
          <circle cx="960" cy="300" r="140" stroke="currentColor" strokeWidth="1" />
          <line x1="600" y1="300" x2="1200" y2="300" stroke="currentColor" strokeWidth="0.75" />
          <line x1="960" y1="0" x2="960" y2="600" stroke="currentColor" strokeWidth="0.75" />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Vision & Mission Statements */}
            <div className="lg:col-span-7 space-y-12">
              <Reveal>
                <p className="text-xs font-semibold tracking-widest uppercase text-[#13B8C5]">
                  Corporate Direction
                </p>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white [text-wrap:balance]">
                  Vision &amp; Mission
                </h2>
              </Reveal>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="border-t border-white/15 pt-8"
              >
                <h3 className="text-xs font-semibold tracking-widest uppercase text-[#13B8C5]">
                  01. Vision
                </h3>
                <p className="mt-4 font-display text-2xl sm:text-3xl font-semibold leading-snug text-white [text-wrap:balance]">
                  &ldquo;{COMPANY_INFO.vision}&rdquo;
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="border-t border-white/15 pt-8"
              >
                <h3 className="text-xs font-semibold tracking-widest uppercase text-[#13B8C5]">
                  02. Mission
                </h3>
                <p className="mt-4 text-base sm:text-lg leading-relaxed text-white/85">
                  {COMPANY_INFO.mission}
                </p>
              </motion.div>
            </div>

            {/* Industry Coverage Panel */}
            <div className="lg:col-span-5 flex flex-col justify-end">
              <Reveal delay={0.22}>
                <div className="rounded-lg border border-white/15 bg-white/[0.04] p-7 sm:p-9">
                  <p className="text-xs font-semibold tracking-widest uppercase text-[#13B8C5]">
                    Scope of Operations
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold text-white">
                    Multi-Sector Industry Coverage
                  </h3>
                  <p className="mt-2 text-sm text-white/70">
                    Delivering EPC, technology supply, and managed services across critical infrastructure sectors:
                  </p>

                  <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 border-t border-white/10 pt-6">
                    {COMPANY_INFO.industryCoverage.map((sector, idx) => (
                      <li
                        key={sector}
                        className="flex items-baseline gap-2.5 text-sm text-white/90"
                      >
                        <span className="font-mono text-xs text-[#13B8C5] tabular-nums">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        <span>{sector}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
