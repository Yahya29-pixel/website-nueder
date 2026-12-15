import React from 'react';
import { Upload } from 'lucide-react';
import { useAssets } from '../context/AssetContext';
import { DIRECTORS } from '../data/nuederData';
import { Reveal } from './MotionPrimitives';

export const LeadershipSection: React.FC = () => {
  const { mediaOverrides, setIsAdminModalOpen } = useAssets();

  return (
    <section id="leadership" className="bg-[#F3F7FB] py-20 lg:py-28 border-b border-[#071E43]/8">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
          <Reveal>
            <p className="text-xs font-semibold tracking-widest uppercase text-[#0756A5]">
              Board of Directors
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#071E43]">
              Leadership &amp; Management
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="max-w-md text-sm text-[#071E43]/70 leading-relaxed">
              Executive leadership steering PT Nueder Indonesia&apos;s multidisciplinary engineering,
              strategic partnerships, technology architecture, and commercial governance.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {DIRECTORS.map((director, idx) => {
            const uploadedPhoto = mediaOverrides[director.imageAssetKey];

            return (
              <Reveal key={director.id} delay={idx * 0.07}>
                <article className="group h-full flex flex-col overflow-hidden rounded-lg border border-[#071E43]/10 bg-white transition-shadow duration-300 hover:shadow-md">
                  {/* Executive Portrait Frame — Never fabricates AI faces */}
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#071E43]">
                    {uploadedPhoto ? (
                      <img
                        src={uploadedPhoto}
                        alt={`${director.name}, ${director.role} of PT Nueder Indonesia`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div className="relative h-full w-full flex flex-col items-center justify-center p-6 text-center transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                        {/* Subtle architectural portrait framing */}
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 opacity-20"
                          style={{
                            backgroundImage:
                              'radial-gradient(circle at 50% 35%, #13B8C5 0%, transparent 60%)',
                          }}
                        />
                        <div className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full border border-white/25 bg-white/[0.06]">
                          <span className="font-display text-2xl font-bold tracking-wider text-white">
                            {director.initials}
                          </span>
                        </div>
                        <p className="relative z-10 mt-5 text-xs font-medium tracking-wider uppercase text-white/70">
                          Executive Portrait Slot
                        </p>
                        <button
                          type="button"
                          onClick={() => setIsAdminModalOpen(true)}
                          className="relative z-10 mt-3 inline-flex items-center gap-1.5 rounded-md border border-white/25 bg-white/10 px-3 py-1.5 text-[11px] font-medium text-white hover:bg-white/20 transition-colors cursor-pointer"
                        >
                          <Upload className="h-3.5 w-3.5" />
                          <span>Upload Photo</span>
                        </button>
                      </div>
                    )}

                    {/* Subtle Gradient Scrim at Bottom of Portrait */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#071E43]/75 to-transparent"
                    />
                  </div>

                  {/* Executive Details */}
                  <div className="flex-1 p-6 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-semibold tracking-wider uppercase text-[#0756A5]">
                        {director.role}
                      </p>
                      <h3 className="mt-1.5 font-display text-lg font-bold tracking-tight text-[#071E43] group-hover:text-[#0756A5] transition-colors">
                        {director.name}
                      </h3>
                    </div>
                    <p className="mt-4 pt-4 border-t border-[#071E43]/8 text-xs text-[#071E43]/70 leading-relaxed">
                      {director.focus}
                    </p>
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
