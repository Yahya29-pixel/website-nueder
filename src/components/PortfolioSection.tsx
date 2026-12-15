import React, { useState } from 'react';
import { Expand, MapPin, Plus, Upload, X } from 'lucide-react';
import { useAssets } from '../context/AssetContext';
import { ProjectCategory, ProjectItem } from '../types/nueder';
import { Reveal } from './MotionPrimitives';

interface PortfolioSectionProps {
  activeCategory: ProjectCategory;
  onSelectCategory: (category: ProjectCategory) => void;
}

const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Vertical Transportation',
  'Water & Wastewater Treatment',
  'Renewable Energy',
  'Telecommunication',
  'Internet of Things',
];

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  activeCategory,
  onSelectCategory,
}) => {
  const { projects, mediaOverrides, setIsAdminModalOpen } = useAssets();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const resolveProjectImage = (proj: ProjectItem): string | undefined => {
    return proj.customImage || mediaOverrides[proj.imageAssetKey];
  };

  return (
    <section id="projects" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <Reveal>
            <p className="text-xs font-semibold tracking-widest uppercase text-[#0756A5]">
              Project Portfolio
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#071E43] [text-wrap:balance]">
              Proven Track Record Across Indonesia
            </h2>
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#071E43]/75">
              Verified project references across high-rise towers, industrial wastewater treatment
              plants, nationwide solar installations, telecommunication networks, and IoT building systems.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <button
              type="button"
              onClick={() => setIsAdminModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-md border border-[#071E43]/20 bg-white px-4 py-2.5 text-xs font-semibold text-[#071E43] hover:bg-[#F3F7FB] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Plus className="h-4 w-4 text-[#0756A5]" />
              <span>Add Project / Upload Photo</span>
            </button>
          </Reveal>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by engineering category"
          className="mb-10 flex flex-wrap items-center gap-1.5 rounded-lg border border-[#071E43]/10 bg-[#F3F7FB] p-1.5"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            const count =
              category === 'All'
                ? projects.length
                : projects.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(category)}
                className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#071E43] text-white'
                    : 'text-[#071E43]/75 hover:bg-white hover:text-[#071E43]'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    isActive ? 'text-[#13B8C5]' : 'text-[#071E43]/50'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {filteredProjects.map((project, idx) => {
            const projectImg = resolveProjectImage(project);

            return (
              <Reveal key={project.id} delay={(idx % 6) * 0.04}>
                <article
                  onClick={() => setSelectedProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(project);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Inspect project ${project.title}`}
                  className="group h-full flex flex-col overflow-hidden rounded-lg border border-[#071E43]/12 bg-white transition-all duration-300 hover:border-[#0756A5]/45 hover:shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0756A5]"
                >
                  {/* Project Photo Slot — Never fakes stock images as Nueder project photos */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#071E43]">
                    {projectImg ? (
                      <img
                        src={projectImg}
                        alt={`${project.title} in ${project.location}`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                      />
                    ) : (
                      <div className="relative h-full w-full flex flex-col justify-between p-5 bg-gradient-to-br from-[#071E43] via-[#07366E] to-[#0756A5] text-white transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 400 240"
                          className="absolute inset-0 h-full w-full opacity-15 text-[#13B8C5]"
                          fill="none"
                        >
                          <path d="M0 180 L140 180 L190 110 L400 110" stroke="currentColor" strokeWidth="1.2" />
                          <circle cx="190" cy="110" r="5" fill="currentColor" />
                          <rect x="28" y="30" width="90" height="54" stroke="currentColor" strokeWidth="1" />
                        </svg>

                        <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#13B8C5]">
                          <span>PROJECT REFERENCE</span>
                          {project.scale && <span className="tabular-nums">{project.scale}</span>}
                        </div>

                        <div className="relative z-10 flex items-end justify-between gap-2">
                          <span className="text-xs text-white/75">
                            Awaiting official site documentation upload
                          </span>
                          <span className="inline-flex h-7 w-7 items-center justify-center rounded bg-white/10 text-white">
                            <Expand className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </div>
                    )}

                    {projectImg && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#071E43]/80 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Expand className="h-4 w-4" />
                      </span>
                    )}
                  </div>

                  {/* Card Details — Clean unboxed metadata */}
                  <div className="flex-1 p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#0756A5]">
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1 text-[#071E43]/70">
                          <MapPin className="h-3 w-3 shrink-0" />
                          <span>{project.location}</span>
                        </span>
                      </div>

                      <h3 className="mt-2 font-display text-lg font-bold text-[#071E43] group-hover:text-[#0756A5] transition-colors">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#071E43]/75 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {project.scale && (
                      <div className="mt-5 pt-3.5 border-t border-[#071E43]/8 flex items-center justify-between text-xs">
                        <span className="text-[#071E43]/55">Project Capacity / Scope</span>
                        <span className="font-mono font-semibold text-[#071E43] tabular-nums">
                          {project.scale}
                        </span>
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Project Lightbox Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071E43]/80 backdrop-blur-xs p-4 sm:p-6"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-lg bg-white shadow-2xl border border-[#071E43]/15"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#071E43]/10 px-6 py-4">
              <div>
                <p className="text-xs font-semibold text-[#0756A5]">
                  {selectedProject.category} · {selectedProject.location}
                </p>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#071E43]">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project lightbox"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#071E43]/70 hover:bg-[#F3F7FB] hover:text-[#071E43] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="aspect-[16/9] w-full bg-[#071E43]">
              {resolveProjectImage(selectedProject) ? (
                <img
                  src={resolveProjectImage(selectedProject)}
                  alt={selectedProject.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain bg-[#071E43]"
                />
              ) : (
                <div className="h-full w-full flex flex-col items-center justify-center p-8 text-center text-white">
                  <p className="font-display text-xl font-bold">{selectedProject.title}</p>
                  <p className="mt-2 text-sm text-white/75 max-w-md">
                    Official site photography for this project can be attached via the Administrator
                    Asset Manager.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedProject(null);
                      setIsAdminModalOpen(true);
                    }}
                    className="mt-5 inline-flex items-center gap-2 rounded-md bg-[#13B8C5] px-4 py-2.5 text-xs font-semibold text-[#071E43] hover:bg-white transition-colors cursor-pointer"
                  >
                    <Upload className="h-4 w-4" />
                    <span>Upload Project Photo</span>
                  </button>
                </div>
              )}
            </div>

            <div className="p-6 sm:p-7 space-y-3">
              <p className="text-sm sm:text-base text-[#071E43]/85 leading-relaxed">
                {selectedProject.description}
              </p>
              {selectedProject.scale && (
                <p className="text-xs font-mono text-[#0756A5]">
                  Verified Scale: {selectedProject.scale}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
