import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  ExternalLink,
  Images,
  MapPin,
  MessageCircle,
  Play,
  Plus,
  Upload,
  X,
} from 'lucide-react';
import { useAssets } from '../context/AssetContext';
import { useLanguage } from '../context/LanguageContext';
import { COMPANY_INFO } from '../data/nuederData';
import { ProjectCategory, ProjectItem } from '../types/nueder';
import { Reveal } from './MotionPrimitives';

interface FeaturedVideo {
  id: string;
  aspect: 'portrait' | 'landscape';
  eyebrowEn: string;
  eyebrowId: string;
  title: string;
  descEn: string;
  descId: string;
  youtubeUrl: string;
  embedUrl: string;
}

const FEATURED_VIDEOS: FeaturedVideo[] = [
  {
    id: 'csr-idsurvey-inews',
    aspect: 'landscape',
    eyebrowEn: 'Media Coverage · INews TV',
    eyebrowId: 'Liputan Media · INews TV',
    title: 'Program CSR Fasilitas Air Sehat & Bersih Nueder x ID Survey INews TV',
    descEn:
      'INews TV coverage highlighting the Corporate Social Responsibility (CSR) healthy and clean drinking water facility program delivered by PT Nueder Indonesia in partnership with IDSurvey.',
    descId:
      'Liputan INews TV mengenai program Corporate Social Responsibility (CSR) pengadaan fasilitas air minum sehat dan bersih hasil kolaborasi PT Nueder Indonesia bersama IDSurvey.',
    youtubeUrl: 'https://youtu.be/6xjbb9G2CTA?si=8x-wBXYdwpqNre2s',
    embedUrl: 'https://www.youtube.com/embed/6xjbb9G2CTA?rel=0',
  },
];

interface PortfolioSectionProps {
  activeCategory: ProjectCategory;
  onSelectCategory: (category: ProjectCategory) => void;
}

const PROJECT_CATEGORIES: { value: ProjectCategory; labelEn: string; labelId: string }[] = [
  { value: 'All', labelEn: 'All', labelId: 'Semua' },
  {
    value: 'Vertical Transportation',
    labelEn: 'Vertical Transportation',
    labelId: 'Transportasi Vertikal',
  },
  {
    value: 'Water & Wastewater Treatment',
    labelEn: 'Water & Wastewater Treatment',
    labelId: 'Pengolahan Air & Limbah',
  },
  { value: 'Renewable Energy', labelEn: 'Renewable Energy', labelId: 'Energi Terbarukan' },
  { value: 'Telecommunication', labelEn: 'Telecommunication', labelId: 'Telekomunikasi' },
  { value: 'Internet of Things', labelEn: 'Internet of Things', labelId: 'Internet of Things' },
];

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  activeCategory,
  onSelectCategory,
}) => {
  const { projects, mediaOverrides, setIsAdminModalOpen } = useAssets();
  const { t } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const openProject = (proj: ProjectItem) => {
    setActiveSlide(0);
    setSelectedProject(proj);
  };

  const getProjectGallery = (proj: ProjectItem): string[] => {
    if (proj.gallery && proj.gallery.length > 0) return proj.gallery;
    const single = proj.customImage || mediaOverrides[proj.imageAssetKey];
    return single ? [single] : [];
  };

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
              {t('Project Portfolio', 'Portofolio Proyek')}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#071E43] [text-wrap:balance]">
              {t('Proven Track Record Across Indonesia', 'Rekam Jejak Terbukti di Seluruh Indonesia')}
            </h2>
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#071E43]/75">
              {t(
                'Verified project references across high-rise commercial, residential, and industrial vertical transportation installations.',
                'Referensi proyek terverifikasi di instalasi transportasi vertikal gedung komersial, residensial, dan fasilitas industri.'
              )}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <button
              type="button"
              onClick={() => setIsAdminModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-md border border-[#071E43]/20 bg-white px-4 py-2.5 text-xs font-semibold text-[#071E43] hover:bg-[#F3F7FB] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Plus className="h-4 w-4 text-[#0756A5]" />
              <span>{t('Add Project / Upload Photo', 'Tambah Proyek / Unggah Foto')}</span>
            </button>
          </Reveal>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={t(
            'Filter projects by engineering category',
            'Saring proyek berdasarkan kategori rekayasa'
          )}
          className="mb-10 flex flex-wrap items-center gap-1.5 rounded-lg border border-[#071E43]/10 bg-[#F3F7FB] p-1.5"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.value;
            const count =
              category.value === 'All'
                ? projects.length
                : projects.filter((p) => p.category === category.value).length;

            if (category.value !== 'All' && count === 0) {
              return null;
            }

            return (
              <button
                key={category.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(category.value)}
                className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#071E43] text-white'
                    : 'text-[#071E43]/75 hover:bg-white hover:text-[#071E43]'
                }`}
              >
                <span>{t(category.labelEn, category.labelId)}</span>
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
            const title = t(project.title, project.titleId || project.title);
            const description = t(
              project.description,
              project.descriptionId || project.description
            );

            return (
              <Reveal key={project.id} delay={(idx % 6) * 0.04}>
                <article
                  onClick={() => openProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openProject(project);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`${t('Inspect project', 'Lihat detail proyek')} ${title}`}
                  className="group h-full flex flex-col overflow-hidden rounded-lg border border-[#071E43]/12 bg-white transition-all duration-300 hover:border-[#0756A5]/45 hover:shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0756A5]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#071E43]">
                    {projectImg ? (
                      <img
                        src={projectImg}
                        alt={`${title} — ${project.location}`}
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
                          <span>{t('PROJECT REFERENCE', 'REFERENSI PROYEK')}</span>
                          {project.scale && <span className="tabular-nums">{project.scale}</span>}
                        </div>

                        <div className="relative z-10 flex items-end justify-between gap-2">
                          <span className="text-xs text-white/75">
                            {t(
                              'Awaiting official site documentation upload',
                              'Menunggu unggahan dokumentasi resmi lokasi'
                            )}
                          </span>
                          <span className="inline-flex h-7 w-7 items-center justify-center rounded bg-white/10 text-white">
                            <Expand className="h-3.5 w-3.5" />
                          </span>
                        </div>
                      </div>
                    )}

                    {project.gallery && project.gallery.length > 1 && (
                      <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-md bg-[#071E43]/85 px-2.5 py-1 text-[11px] font-semibold text-white">
                        <Images className="h-3.5 w-3.5 text-[#13B8C5]" />
                        <span>
                          {project.gallery.length} {t('Photos', 'Foto')}
                        </span>
                      </span>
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
                        {title}
                      </h3>
                      <p className="mt-2.5 text-sm text-[#071E43]/75 leading-relaxed">
                        {description}
                      </p>
                    </div>

                    {project.scale && (
                      <div className="mt-5 pt-3.5 border-t border-[#071E43]/8 flex items-center justify-between text-xs">
                        <span className="text-[#071E43]/55">
                          {t('Project Capacity / Scope', 'Kapasitas / Lingkup Proyek')}
                        </span>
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

        {/* Featured Project Video Documentation */}
        <div className="mt-12 lg:mt-16 space-y-8">
          {FEATURED_VIDEOS.map((video, idx) => {
            const isLandscape = video.aspect === 'landscape';

            return (
              <Reveal key={video.id} delay={idx * 0.08}>
                <div className="overflow-hidden rounded-lg border border-[#071E43]/12 bg-[#F3F7FB]">
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
                    <div
                      className={`${
                        isLandscape
                          ? 'lg:col-span-7 p-4 sm:p-6 lg:p-8'
                          : 'lg:col-span-5 p-6 sm:p-8'
                      } bg-[#071E43] flex items-center justify-center`}
                    >
                      <div
                        className={`w-full ${
                          isLandscape
                            ? 'aspect-video'
                            : 'max-w-[290px] aspect-[9/16]'
                        } overflow-hidden rounded-lg border border-white/15 bg-black shadow-xl`}
                      >
                        <iframe
                          src={video.embedUrl}
                          title={video.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          referrerPolicy="strict-origin-when-cross-origin"
                          allowFullScreen
                          className="h-full w-full border-0"
                        />
                      </div>
                    </div>

                    <div
                      className={`${
                        isLandscape ? 'lg:col-span-5' : 'lg:col-span-7'
                      } p-6 sm:p-10 lg:p-12 space-y-5`}
                    >
                      <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-[#0756A5]">
                        <Play className="h-3.5 w-3.5 fill-current" />
                        <span>{t(video.eyebrowEn, video.eyebrowId)}</span>
                      </div>

                      <h3 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-[#071E43] leading-snug [text-wrap:balance]">
                        {video.title}
                      </h3>

                      <p className="text-sm sm:text-base text-[#071E43]/75 leading-relaxed">
                        {t(video.descEn, video.descId)}
                      </p>

                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        <a
                          href={video.youtubeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-md bg-[#071E43] px-5 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-[#0756A5] transition-colors whitespace-nowrap"
                        >
                          <ExternalLink className="h-4 w-4" />
                          <span>{t('Watch on YouTube', 'Tonton di YouTube')}</span>
                        </a>

                        <a
                          href={`${COMPANY_INFO.whatsapp.url}?text=${encodeURIComponent(
                            t(
                              `Hello PT Nueder Indonesia, I would like to inquire about: ${video.title}`,
                              `Halo PT Nueder Indonesia, saya ingin berkonsultasi mengenai: ${video.title}`
                            )
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-md bg-[#25D366] px-5 py-3 text-xs sm:text-sm font-semibold text-[#052e16] hover:bg-[#1fb858] transition-colors whitespace-nowrap"
                        >
                          <MessageCircle className="h-4 w-4" />
                          <span>{t('Consult via WhatsApp', 'Konsultasi via WhatsApp')}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Project Lightbox Modal */}
      {selectedProject && (() => {
        const gallery = getProjectGallery(selectedProject);
        const currentImg = gallery[activeSlide] || gallery[0];
        const hasMultiple = gallery.length > 1;

        return (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t(selectedProject.title, selectedProject.titleId || selectedProject.title)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#071E43]/80 backdrop-blur-xs p-4 sm:p-6"
            onClick={() => setSelectedProject(null)}
          >
            <div
              className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-lg bg-white shadow-2xl border border-[#071E43]/15"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-[#071E43]/10 px-6 py-4">
                <div>
                  <p className="text-xs font-semibold text-[#0756A5]">
                    {selectedProject.category} · {selectedProject.location}
                  </p>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#071E43]">
                    {t(selectedProject.title, selectedProject.titleId || selectedProject.title)}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label={t('Close project lightbox', 'Tutup pratinjau proyek')}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#071E43]/70 hover:bg-[#F3F7FB] hover:text-[#071E43] transition-colors cursor-pointer shrink-0"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative aspect-[16/10] w-full bg-[#071E43]">
                {currentImg ? (
                  <>
                    <img
                      src={currentImg}
                      alt={`${t(selectedProject.title, selectedProject.titleId || selectedProject.title)} (${activeSlide + 1}/${gallery.length})`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain bg-[#071E43]"
                    />
                    {hasMultiple && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveSlide((prev) => (prev - 1 + gallery.length) % gallery.length)
                          }
                          aria-label={t('Previous photo', 'Foto sebelumnya')}
                          className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#071E43]/80 text-white hover:bg-[#0756A5] transition-colors cursor-pointer"
                        >
                          <ChevronLeft className="h-5 w-5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveSlide((prev) => (prev + 1) % gallery.length)}
                          aria-label={t('Next photo', 'Foto berikutnya')}
                          className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#071E43]/80 text-white hover:bg-[#0756A5] transition-colors cursor-pointer"
                        >
                          <ChevronRight className="h-5 w-5" />
                        </button>
                        <span className="absolute bottom-3 right-3 rounded bg-[#071E43]/85 px-2.5 py-1 font-mono text-[11px] font-semibold text-white tabular-nums">
                          {activeSlide + 1} / {gallery.length}
                        </span>
                      </>
                    )}
                  </>
                ) : (
                  <div className="h-full w-full flex flex-col items-center justify-center p-8 text-center text-white">
                    <p className="font-display text-xl font-bold">
                      {t(selectedProject.title, selectedProject.titleId || selectedProject.title)}
                    </p>
                    <p className="mt-2 text-sm text-white/75 max-w-md">
                      {t(
                        'Official site photography for this project can be attached via the Administrator Asset Manager.',
                        'Foto dokumentasi resmi proyek ini dapat dilampirkan melalui Manajer Aset Administrator.'
                      )}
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
                      <span>{t('Upload Project Photo', 'Unggah Foto Proyek')}</span>
                    </button>
                  </div>
                )}
              </div>

              {hasMultiple && (
                <div className="grid grid-cols-4 gap-2 bg-[#F3F7FB] px-6 py-3 border-b border-[#071E43]/10">
                  {gallery.map((thumb, i) => (
                    <button
                      key={thumb}
                      type="button"
                      onClick={() => setActiveSlide(i)}
                      aria-label={`${t('View photo', 'Lihat foto')} ${i + 1}`}
                      className={`aspect-[16/10] overflow-hidden rounded border-2 transition-all cursor-pointer ${
                        i === activeSlide
                          ? 'border-[#0756A5] opacity-100'
                          : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={thumb}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-center"
                      />
                    </button>
                  ))}
                </div>
              )}

              <div className="p-6 sm:p-7 space-y-3">
                <p className="text-sm sm:text-base text-[#071E43]/85 leading-relaxed">
                  {t(
                    selectedProject.description,
                    selectedProject.descriptionId || selectedProject.description
                  )}
                </p>
                {selectedProject.scale && (
                  <p className="text-xs font-mono text-[#0756A5]">
                    {t('Verified Scale', 'Skala Terverifikasi')}: {selectedProject.scale}
                  </p>
                )}
              </div>
            </div>
          </div>
        );
      })()}
    </section>
  );
};
