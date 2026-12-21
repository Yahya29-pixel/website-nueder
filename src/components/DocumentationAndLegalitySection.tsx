import React, { useState } from 'react';
import { Download, Expand, FileText, Upload, X } from 'lucide-react';
import { useAssets } from '../context/AssetContext';
import { useLanguage } from '../context/LanguageContext';
import { LEGALITY_DOCUMENTS } from '../data/nuederData';
import { LegalityDocument } from '../types/nueder';
import { Reveal } from './MotionPrimitives';

export const DocumentationAndLegalitySection: React.FC = () => {
  const { mediaOverrides, setIsAdminModalOpen } = useAssets();
  const { t } = useLanguage();
  const [activeLegality, setActiveLegality] = useState<LegalityDocument | null>(null);

  const resolveLegalityAsset = (doc: LegalityDocument) =>
    mediaOverrides[doc.assetKey] || doc.defaultImage;

  return (
    <>
      {/* SECTION N: COMPANY LEGALITY */}
      <section id="legality" className="bg-[#F3F7FB] py-20 lg:py-28">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <Reveal>
              <p className="text-xs font-semibold tracking-widest uppercase text-[#0756A5]">
                {t('Company Legality', 'Legalitas Perusahaan')}
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#071E43] [text-wrap:balance]">
                {t(
                  'Corporate Legal & Compliance Records',
                  'Dokumen Legalitas & Kepatuhan Korporasi'
                )}
              </h2>
              <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#071E43]/75">
                {t(
                  'Official legal, registration, licensing, domicile, taxation, and employment compliance records of PT Nueder Indonesia.',
                  'Dokumen resmi pendirian, perizinan, domisili, perpajakan, dan kepatuhan ketenagakerjaan PT Nueder Indonesia.'
                )}
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <button
                type="button"
                onClick={() => setIsAdminModalOpen(true)}
                className="inline-flex items-center gap-2 rounded-md border border-[#071E43]/20 bg-white px-4 py-2.5 text-xs font-semibold text-[#071E43] hover:bg-[#F3F7FB] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Upload className="h-4 w-4 text-[#0756A5]" />
                <span>{t('Manage Legal Documents', 'Kelola Dokumen Legalitas')}</span>
              </button>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {LEGALITY_DOCUMENTS.map((doc, idx) => {
              const docImg = resolveLegalityAsset(doc);
              const isPdf = docImg?.startsWith('data:application/pdf');
              const title = t(doc.title, doc.titleId);

              return (
                <Reveal key={doc.id} delay={(idx % 4) * 0.06}>
                  <article className="group h-full flex flex-col overflow-hidden rounded-lg border border-[#071E43]/12 bg-white shadow-xs transition-all duration-200 hover:border-[#0756A5]/45 hover:shadow-md">
                    <button
                      type="button"
                      onClick={() => setActiveLegality(doc)}
                      aria-label={`${t('Preview & Zoom', 'Pratinjau & Perbesar')} ${title}`}
                      className="aspect-[3/4] w-full bg-white border-b border-[#071E43]/10 p-3 flex items-center justify-center cursor-pointer overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0756A5]"
                    >
                      {docImg && !isPdf ? (
                        <img
                          src={docImg}
                          alt={title}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="h-full w-full rounded border border-dashed border-[#071E43]/20 bg-[#F3F7FB]/55 flex flex-col items-center justify-center p-5 text-center">
                          <FileText className="h-9 w-9 text-[#0756A5]" />
                          <p className="mt-3 font-display text-sm font-bold text-[#071E43]">
                            {doc.pageSource}
                          </p>
                          <p className="mt-1 text-xs text-[#071E43]/65 leading-relaxed">
                            {isPdf
                              ? t(
                                  'PDF document attached and ready for download',
                                  'Dokumen PDF terlampir dan siap diunduh'
                                )
                              : t(
                                  'Attach official document scan or PDF',
                                  'Lampirkan pindaian resmi atau PDF'
                                )}
                          </p>
                        </div>
                      )}
                    </button>

                    <div className="flex-1 p-5 flex flex-col justify-between bg-white">
                      <div>
                        <p className="text-[11px] font-semibold tracking-wide text-[#0756A5]">
                          {t(doc.category, doc.categoryId)}
                        </p>
                        <h3 className="mt-1.5 font-display text-sm font-bold text-[#071E43] leading-snug">
                          {title}
                        </h3>
                        <p className="mt-1.5 text-[11px] text-[#071E43]/65 leading-relaxed">
                          {t(doc.referenceNote, doc.referenceNoteId)}
                        </p>
                      </div>

                      <div className="mt-4 pt-3.5 border-t border-[#071E43]/8 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setActiveLegality(doc)}
                          className="inline-flex items-center gap-1.5 rounded-md bg-[#071E43] px-3 py-2 text-[11px] font-semibold text-white hover:bg-[#0756A5] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <Expand className="h-3.5 w-3.5" />
                          <span>{t('Preview', 'Lihat')}</span>
                        </button>

                        {docImg && (
                          <a
                            href={docImg}
                            download={`${doc.id}.${
                              isPdf
                                ? 'pdf'
                                : docImg.endsWith('.jpeg') || docImg.endsWith('.jpg')
                                ? 'jpg'
                                : 'png'
                            }`}
                            className="inline-flex items-center gap-1.5 rounded-md border border-[#071E43]/20 px-3 py-2 text-[11px] font-semibold text-[#071E43] hover:bg-[#F3F7FB] transition-colors whitespace-nowrap"
                          >
                            <Download className="h-3.5 w-3.5" />
                            <span>{t('Download', 'Unduh')}</span>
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

      {/* Legality Document Zoom Modal */}
      {activeLegality && (() => {
        const modalAsset = resolveLegalityAsset(activeLegality);
        const isModalPdf = modalAsset?.startsWith('data:application/pdf');
        return (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t(activeLegality.title, activeLegality.titleId)}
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
                    {t(activeLegality.category, activeLegality.categoryId)} ·{' '}
                    {activeLegality.pageSource}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#071E43]">
                    {t(activeLegality.title, activeLegality.titleId)}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveLegality(null)}
                  aria-label={t('Close legal document preview', 'Tutup pratinjau dokumen legalitas')}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md text-[#071E43]/70 hover:bg-[#F3F7FB] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex-1 overflow-auto bg-[#F3F7FB] p-6 flex items-center justify-center">
                {modalAsset ? (
                  isModalPdf ? (
                    <iframe
                      src={modalAsset}
                      title={t(activeLegality.title, activeLegality.titleId)}
                      className="h-[65vh] w-full rounded border border-[#071E43]/15 bg-white"
                    />
                  ) : (
                    <img
                      src={modalAsset}
                      alt={t(activeLegality.title, activeLegality.titleId)}
                      referrerPolicy="no-referrer"
                      className="max-h-[70vh] w-auto rounded bg-white shadow-sm object-contain"
                    />
                  )
                ) : (
                  <div className="rounded-lg border border-dashed border-[#071E43]/25 bg-white p-10 text-center max-w-md">
                    <FileText className="mx-auto h-12 w-12 text-[#0756A5]" />
                    <p className="mt-4 font-display text-base font-bold text-[#071E43]">
                      {t('Document File Not Yet Attached', 'Berkas Dokumen Belum Dilampirkan')}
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
                      <span>{t('Open Asset Manager', 'Buka Manajer Aset')}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })()}
    </>
  );
};
