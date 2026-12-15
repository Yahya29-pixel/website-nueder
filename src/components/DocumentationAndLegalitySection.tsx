import React, { useState } from 'react';
import { Download, Expand, FileText, Plus, Upload, X } from 'lucide-react';
import { useAssets } from '../context/AssetContext';
import { LEGALITY_DOCUMENTS } from '../data/nuederData';
import { DocumentationCategory, DocumentationItem, LegalityDocument } from '../types/nueder';
import { Reveal } from './MotionPrimitives';

const DOC_CATEGORIES: DocumentationCategory[] = [
  'All',
  'Project Documentation',
  'Factory Visits',
  'International Meetings',
  'Engineering Activities',
  'Site Inspection',
  'Partnership Activities',
];

export const DocumentationAndLegalitySection: React.FC = () => {
  const { documentationItems, mediaOverrides, setIsAdminModalOpen } = useAssets();
  const [activeDocCategory, setActiveDocCategory] = useState<DocumentationCategory>('All');
  const [lightboxDoc, setLightboxDoc] = useState<DocumentationItem | null>(null);
  const [activeLegality, setActiveLegality] = useState<LegalityDocument | null>(null);

  const filteredDocs =
    activeDocCategory === 'All'
      ? documentationItems
      : documentationItems.filter((item) => item.category === activeDocCategory);

  const resolveDocImage = (item: DocumentationItem) =>
    item.customImage || mediaOverrides[item.imageAssetKey];

  return (
    <>
      {/* SECTION M: DOCUMENTATION & GALLERY */}
      <section id="documentation" className="bg-[#F3F7FB] py-20 lg:py-28 border-b border-[#071E43]/8">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <Reveal>
              <p className="text-xs font-semibold tracking-widest uppercase text-[#0756A5]">
                Documentation &amp; Gallery
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#071E43] [text-wrap:balance]">
                Our Journey in Projects &amp; Technology
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <button
                type="button"
                onClick={() => setIsAdminModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-md border border-[#071E43]/20 bg-white px-4 py-2.5 text-xs font-semibold text-[#071E43] hover:bg-[#071E43] hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Plus className="h-4 w-4" />
                <span>Add Documentation Photo</span>
              </button>
            </Reveal>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter documentation gallery"
            className="mb-10 flex flex-wrap items-center gap-1.5 rounded-lg border border-[#071E43]/10 bg-white p-1.5"
          >
            {DOC_CATEGORIES.map((category) => {
              const isActive = activeDocCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveDocCategory(category)}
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

          {/* Masonry-style Responsive Grid */}
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {filteredDocs.map((doc, idx) => {
              const imgUrl = resolveDocImage(doc);
              return (
                <Reveal key={doc.id} delay={(idx % 6) * 0.04} className="break-inside-avoid">
                  <article
                    onClick={() => setLightboxDoc(doc)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setLightboxDoc(doc);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    className="group overflow-hidden rounded-lg border border-[#071E43]/10 bg-white transition-all duration-300 hover:border-[#0756A5]/40 hover:shadow-md cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0756A5]"
                  >
                    <div
                      className={`relative w-full overflow-hidden bg-[#071E43] ${
                        idx % 2 === 0 ? 'aspect-[4/3]' : 'aspect-[16/11]'
                      }`}
                    >
                      {imgUrl ? (
                        <img
                          src={imgUrl}
                          alt={doc.title}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                        />
                      ) : (
                        <div className="h-full w-full flex flex-col justify-between p-5 bg-gradient-to-br from-[#071E43] to-[#087FC0] text-white">
                          <span className="text-[11px] font-mono uppercase tracking-wider text-[#13B8C5]">
                            {doc.category}
                          </span>
                          <div className="flex items-end justify-between gap-3">
                            <p className="text-xs text-white/75">
                              Upload PDF documentation image via Asset Manager
                            </p>
                            <Expand className="h-4 w-4 text-white/80 shrink-0" />
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="p-5">
                      <p className="text-xs font-medium text-[#0756A5]">
                        {doc.category} · {doc.location}
                      </p>
                      <h3 className="mt-1.5 font-display text-base font-bold text-[#071E43]">
                        {doc.title}
                      </h3>
                      <p className="mt-2 text-xs text-[#071E43]/70 leading-relaxed">
                        {doc.caption}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION N: COMPANY LEGALITY */}
      <section id="legality" className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <Reveal>
              <p className="text-xs font-semibold tracking-widest uppercase text-[#0756A5]">
                Company Legality
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#071E43] [text-wrap:balance]">
                Corporate Legal &amp; Compliance Records
              </h2>
              <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#071E43]/75">
                Authentic legal documentation referenced from PT Nueder Indonesia&apos;s Company
                Profile (Pages 7–9). Documents render verbatim from uploaded administrator files
                without modification.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <button
                type="button"
                onClick={() => setIsAdminModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-md border border-[#071E43]/20 bg-white px-4 py-2.5 text-xs font-semibold text-[#071E43] hover:bg-[#F3F7FB] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Upload className="h-4 w-4 text-[#0756A5]" />
                <span>Attach Legal Documents</span>
              </button>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {LEGALITY_DOCUMENTS.map((doc, idx) => {
              const docImg = mediaOverrides[doc.assetKey];
              const isPdf = docImg?.startsWith('data:application/pdf');

              return (
                <Reveal key={doc.id} delay={idx * 0.08}>
                  <article className="h-full flex flex-col overflow-hidden rounded-lg border border-[#071E43]/12 bg-white shadow-xs">
                    {/* Clean White Document Preview Frame */}
                    <div className="aspect-[3/4] w-full bg-white border-b border-[#071E43]/10 p-4 flex items-center justify-center">
                      {docImg && !isPdf ? (
                        <img
                          src={docImg}
                          alt={doc.title}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <div className="h-full w-full rounded border border-dashed border-[#071E43]/20 bg-[#F3F7FB]/55 flex flex-col items-center justify-center p-6 text-center">
                          <FileText className="h-10 w-10 text-[#0756A5]" />
                          <p className="mt-4 font-display text-sm font-bold text-[#071E43]">
                            {doc.pageSource}
                          </p>
                          <p className="mt-1 text-xs text-[#071E43]/65 leading-relaxed">
                            {isPdf
                              ? 'PDF document attached and ready for download'
                              : 'Upload official scan or PDF from Company Profile Pages 7–9'}
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="flex-1 p-6 flex flex-col justify-between bg-white">
                      <div>
                        <p className="text-xs font-medium text-[#0756A5]">
                          {doc.category} · {doc.pageSource}
                        </p>
                        <h3 className="mt-1.5 font-display text-base font-bold text-[#071E43]">
                          {doc.title}
                        </h3>
                        <p className="mt-1.5 text-xs text-[#071E43]/65">{doc.referenceNote}</p>
                      </div>

                      <div className="mt-5 pt-4 border-t border-[#071E43]/8 flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setActiveLegality(doc)}
                          className="inline-flex items-center gap-1.5 rounded-md bg-[#071E43] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0756A5] transition-colors cursor-pointer"
                        >
                          <Expand className="h-3.5 w-3.5" />
                          <span>Preview &amp; Zoom</span>
                        </button>

                        {docImg && (
                          <a
                            href={docImg}
                            download={`${doc.id}.${isPdf ? 'pdf' : 'png'}`}
                            className="inline-flex items-center gap-1.5 rounded-md border border-[#071E43]/20 px-3.5 py-2 text-xs font-semibold text-[#071E43] hover:bg-[#F3F7FB] transition-colors"
                          >
                            <Download className="h-3.5 w-3.5" />
                            <span>Download</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Documentation Lightbox */}
      {lightboxDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxDoc.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071E43]/80 backdrop-blur-xs p-4 sm:p-6"
          onClick={() => setLightboxDoc(null)}
        >
          <div
            className="w-full max-w-3xl overflow-hidden rounded-lg bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#071E43]/10 px-6 py-4">
              <div>
                <p className="text-xs font-semibold text-[#0756A5]">
                  {lightboxDoc.category} · {lightboxDoc.location}
                </p>
                <h3 className="font-display text-lg font-bold text-[#071E43]">
                  {lightboxDoc.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxDoc(null)}
                aria-label="Close documentation preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#071E43]/70 hover:bg-[#F3F7FB] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="aspect-[16/10] w-full bg-[#071E43]">
              {resolveDocImage(lightboxDoc) ? (
                <img
                  src={resolveDocImage(lightboxDoc)}
                  alt={lightboxDoc.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                />
              ) : (
                <div className="h-full w-full flex flex-col items-center justify-center p-8 text-center text-white">
                  <p className="font-display text-lg font-bold">{lightboxDoc.title}</p>
                  <p className="mt-2 text-sm text-white/75 max-w-md">{lightboxDoc.caption}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setLightboxDoc(null);
                      setIsAdminModalOpen(true);
                    }}
                    className="mt-4 inline-flex items-center gap-2 rounded-md bg-[#13B8C5] px-4 py-2 text-xs font-semibold text-[#071E43] cursor-pointer"
                  >
                    <Upload className="h-4 w-4" />
                    <span>Upload Documentation Photo</span>
                  </button>
                </div>
              )}
            </div>
            <div className="p-6 text-sm text-[#071E43]/80">{lightboxDoc.caption}</div>
          </div>
        </div>
      )}

      {/* Legality Document Zoom Modal */}
      {activeLegality && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLegality.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071E43]/85 backdrop-blur-xs p-4 sm:p-6"
          onClick={() => setActiveLegality(null)}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden rounded-lg bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#071E43]/10 px-6 py-4">
              <div>
                <p className="text-xs font-semibold text-[#0756A5]">
                  {activeLegality.category} · {activeLegality.pageSource}
                </p>
                <h3 className="font-display text-lg font-bold text-[#071E43]">
                  {activeLegality.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveLegality(null)}
                aria-label="Close legal document preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#071E43]/70 hover:bg-[#F3F7FB] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-auto bg-[#F3F7FB] p-6 flex items-center justify-center">
              {mediaOverrides[activeLegality.assetKey] ? (
                mediaOverrides[activeLegality.assetKey].startsWith('data:application/pdf') ? (
                  <iframe
                    src={mediaOverrides[activeLegality.assetKey]}
                    title={activeLegality.title}
                    className="h-[65vh] w-full rounded border border-[#071E43]/15 bg-white"
                  />
                ) : (
                  <img
                    src={mediaOverrides[activeLegality.assetKey]}
                    alt={activeLegality.title}
                    referrerPolicy="no-referrer"
                    className="max-h-[70vh] w-auto rounded bg-white shadow-sm"
                  />
                )
              ) : (
                <div className="rounded-lg border border-dashed border-[#071E43]/25 bg-white p-10 text-center max-w-md">
                  <FileText className="mx-auto h-12 w-12 text-[#0756A5]" />
                  <p className="mt-4 font-display text-base font-bold text-[#071E43]">
                    Document File Not Yet Attached
                  </p>
                  <p className="mt-2 text-xs text-[#071E43]/70 leading-relaxed">
                    To preserve legal accuracy, PT Nueder Indonesia&apos;s documents from PDF pages
                    7–9 are never simulated. Attach the authentic scan or PDF via the Administrator
                    Asset Manager.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveLegality(null);
                      setIsAdminModalOpen(true);
                    }}
                    className="mt-5 inline-flex items-center gap-2 rounded-md bg-[#071E43] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0756A5] transition-colors cursor-pointer"
                  >
                    <Upload className="h-4 w-4" />
                    <span>Open Asset Manager</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
