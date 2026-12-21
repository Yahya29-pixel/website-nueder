import React, { useState } from 'react';
import {
  Check,
  Download,
  FolderPlus,
  Image as ImageIcon,
  Settings,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useAssets } from '../context/AssetContext';
import { CLIENTS, MEDIA_SLOTS } from '../data/nuederData';
import { DocumentationCategory, ProjectCategory } from '../types/nueder';

type AdminTab = 'media' | 'projects' | 'documentation' | 'settings';

export const AdminAssetModal: React.FC = () => {
  const {
    isAdminModalOpen,
    setIsAdminModalOpen,
    mediaOverrides,
    setMediaAsset,
    removeMediaAsset,
    projects,
    addCustomProject,
    removeCustomProject,
    documentationItems,
    addCustomDoc,
    removeCustomDoc,
    contactEndpoint,
    setContactEndpoint,
    exportConfigJson,
    importConfigJson,
    resetAllCustomAssets,
  } = useAssets();

  const [activeTab, setActiveTab] = useState<AdminTab>('media');

  // New Project Form State
  const [projTitle, setProjTitle] = useState('');
  const [projCategory, setProjCategory] =
    useState<Exclude<ProjectCategory, 'All'>>('Vertical Transportation');
  const [projLocation, setProjLocation] = useState('');
  const [projScale, setProjScale] = useState('');
  const [projDesc, setProjDesc] = useState('');
  const [projImg, setProjImg] = useState('');

  // New Documentation Form State
  const [docTitle, setDocTitle] = useState('');
  const [docCategory, setDocCategory] =
    useState<Exclude<DocumentationCategory, 'All'>>('Project Documentation');
  const [docLocation, setDocLocation] = useState('');
  const [docCaption, setDocCaption] = useState('');
  const [docImg, setDocImg] = useState('');

  const [endpointDraft, setEndpointDraft] = useState(contactEndpoint);
  const [savedNotice, setSavedNotice] = useState('');

  if (!isAdminModalOpen) return null;

  const readFileAsDataUrl = (file: File, onDone: (dataUrl: string) => void) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onDone(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projTitle.trim() || !projLocation.trim() || !projDesc.trim()) return;
    addCustomProject({
      title: projTitle.trim(),
      category: projCategory,
      location: projLocation.trim(),
      scale: projScale.trim() || undefined,
      description: projDesc.trim(),
      imageAssetKey: `custom_proj_${Date.now()}`,
      customImage: projImg || undefined,
    });
    setProjTitle('');
    setProjLocation('');
    setProjScale('');
    setProjDesc('');
    setProjImg('');
    setSavedNotice('Project added to portfolio.');
  };

  const handleAddDoc = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docTitle.trim() || !docLocation.trim() || !docCaption.trim()) return;
    addCustomDoc({
      title: docTitle.trim(),
      category: docCategory,
      location: docLocation.trim(),
      caption: docCaption.trim(),
      imageAssetKey: `custom_doc_${Date.now()}`,
      customImage: docImg || undefined,
    });
    setDocTitle('');
    setDocLocation('');
    setDocCaption('');
    setDocImg('');
    setSavedNotice('Documentation item added.');
  };

  const handleExportJson = () => {
    const blob = new Blob([exportConfigJson()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'nueder-assets-config.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Administrator Asset & Content Manager"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#071E43]/80 backdrop-blur-xs p-3 sm:p-6"
      onClick={() => setIsAdminModalOpen(false)}
    >
      <div
        className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-[#071E43]/20 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#071E43]/10 bg-[#071E43] px-6 py-4 text-white">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-wider text-[#13B8C5]">
              Administrator Workspace
            </p>
            <h2 className="font-display text-lg font-bold">
              Media Asset &amp; Content Manager
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsAdminModalOpen(false)}
            aria-label="Close asset manager"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-white/80 hover:bg-white/10 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-1 border-b border-[#071E43]/10 bg-[#F3F7FB] px-6 py-2.5">
          {(
            [
              { id: 'media', label: 'Brand, Directors & Legality Media', icon: ImageIcon },
              { id: 'projects', label: 'Add Project Portfolio', icon: FolderPlus },
              { id: 'documentation', label: 'Add Documentation', icon: Upload },
              { id: 'settings', label: 'Contact Endpoint & Backup', icon: Settings },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  setSavedNotice('');
                }}
                className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#071E43] text-white'
                    : 'text-[#071E43]/75 hover:bg-white hover:text-[#071E43]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {savedNotice && (
            <div className="flex items-center gap-2 rounded-md border border-emerald-700/20 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-900">
              <Check className="h-4 w-4 text-emerald-700" />
              <span>{savedNotice}</span>
            </div>
          )}

          {activeTab === 'media' && (
            <div className="space-y-8">
              <div>
                <h3 className="font-display text-sm font-bold text-[#071E43] mb-3">
                  Core Corporate, Leadership, Product, Partner &amp; Legality Slots
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {MEDIA_SLOTS.map((slot) => {
                    const current = mediaOverrides[slot.key];
                    return (
                      <div
                        key={slot.key}
                        className="rounded-md border border-[#071E43]/12 bg-[#F3F7FB]/50 p-4 flex flex-col justify-between gap-3"
                      >
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0756A5]">
                            {slot.group}
                          </p>
                          <p className="mt-0.5 text-xs font-semibold text-[#071E43]">
                            {slot.label}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <label className="inline-flex items-center gap-1.5 rounded bg-[#071E43] px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-[#0756A5] transition-colors cursor-pointer">
                            <Upload className="h-3 w-3" />
                            <span>{current ? 'Replace File' : 'Upload File'}</span>
                            <input
                              type="file"
                              accept={slot.acceptsPdf ? 'image/*,application/pdf' : 'image/*'}
                              className="sr-only"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  readFileAsDataUrl(file, (url) => {
                                    setMediaAsset(slot.key, url);
                                    setSavedNotice(`Updated "${slot.label}".`);
                                  });
                                }
                              }}
                            />
                          </label>

                          {current && (
                            <button
                              type="button"
                              onClick={() => removeMediaAsset(slot.key)}
                              className="inline-flex items-center gap-1 rounded border border-red-700/20 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-red-700 hover:bg-red-50 cursor-pointer"
                            >
                              <Trash2 className="h-3 w-3" />
                              <span>Remove</span>
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <h3 className="font-display text-sm font-bold text-[#071E43] mb-3">
                  Client Organization Logos (15 Official Slots)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {CLIENTS.map((client) => {
                    const current = mediaOverrides[client.imageAssetKey];
                    return (
                      <div
                        key={client.id}
                        className="flex items-center justify-between gap-2 rounded border border-[#071E43]/10 bg-white px-3 py-2.5"
                      >
                        <span className="text-xs font-medium text-[#071E43] truncate">
                          {client.name}
                        </span>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <label className="rounded bg-[#F3F7FB] px-2 py-1 text-[11px] font-semibold text-[#0756A5] hover:bg-[#071E43] hover:text-white transition-colors cursor-pointer">
                            {current ? 'Replace' : 'Upload'}
                            <input
                              type="file"
                              accept="image/*"
                              className="sr-only"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) {
                                  readFileAsDataUrl(file, (url) => {
                                    setMediaAsset(client.imageAssetKey, url);
                                    setSavedNotice(`Uploaded logo for ${client.name}.`);
                                  });
                                }
                              }}
                            />
                          </label>
                          {current && (
                            <button
                              type="button"
                              onClick={() => removeMediaAsset(client.imageAssetKey)}
                              aria-label={`Remove ${client.name} logo`}
                              className="text-red-700 hover:text-red-900 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddProject}
                className="rounded-lg border border-[#071E43]/12 bg-[#F3F7FB]/50 p-5 space-y-4"
              >
                <h3 className="font-display text-sm font-bold text-[#071E43]">
                  Add New Project Reference
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={projTitle}
                    onChange={(e) => setProjTitle(e.target.value)}
                    placeholder="Project Title *"
                    className="rounded-md border border-[#071E43]/20 bg-white px-3 py-2 text-xs text-[#071E43]"
                  />
                  <select
                    value={projCategory}
                    onChange={(e) =>
                      setProjCategory(e.target.value as Exclude<ProjectCategory, 'All'>)
                    }
                    className="rounded-md border border-[#071E43]/20 bg-white px-3 py-2 text-xs text-[#071E43]"
                  >
                    <option value="Vertical Transportation">Vertical Transportation</option>
                    <option value="Water & Wastewater Treatment">
                      Water &amp; Wastewater Treatment
                    </option>
                    <option value="Renewable Energy">Renewable Energy</option>
                    <option value="Telecommunication">Telecommunication</option>
                    <option value="Internet of Things">Internet of Things</option>
                  </select>
                  <input
                    type="text"
                    required
                    value={projLocation}
                    onChange={(e) => setProjLocation(e.target.value)}
                    placeholder="Project Location (e.g. Jakarta) *"
                    className="rounded-md border border-[#071E43]/20 bg-white px-3 py-2 text-xs text-[#071E43]"
                  />
                  <input
                    type="text"
                    value={projScale}
                    onChange={(e) => setProjScale(e.target.value)}
                    placeholder="Scale / Capacity (optional)"
                    className="rounded-md border border-[#071E43]/20 bg-white px-3 py-2 text-xs text-[#071E43]"
                  />
                </div>
                <textarea
                  required
                  rows={2}
                  value={projDesc}
                  onChange={(e) => setProjDesc(e.target.value)}
                  placeholder="Short Engineering Description *"
                  className="w-full rounded-md border border-[#071E43]/20 bg-white px-3 py-2 text-xs text-[#071E43]"
                />
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <label className="inline-flex items-center gap-2 rounded border border-[#071E43]/20 bg-white px-3 py-1.5 text-xs font-semibold text-[#071E43] cursor-pointer">
                    <Upload className="h-3.5 w-3.5" />
                    <span>{projImg ? 'Project Photo Attached' : 'Attach Project Photo'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) readFileAsDataUrl(file, setProjImg);
                      }}
                    />
                  </label>
                  <button
                    type="submit"
                    className="rounded-md bg-[#071E43] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0756A5] cursor-pointer"
                  >
                    Add Project to Portfolio
                  </button>
                </div>
              </form>

              <div>
                <h4 className="font-display text-xs font-bold uppercase tracking-wider text-[#0756A5] mb-3">
                  Attach Photos to Existing Projects
                </h4>
                <div className="space-y-2">
                  {projects.map((p) => {
                    const hasPhoto = Boolean(p.customImage || mediaOverrides[p.imageAssetKey]);
                    return (
                      <div
                        key={p.id}
                        className="flex items-center justify-between gap-3 rounded border border-[#071E43]/10 px-4 py-2.5 text-xs"
                      >
                        <div className="min-w-0">
                          <p className="font-semibold text-[#071E43] truncate">{p.title}</p>
                          <p className="text-[#071E43]/60">
                            {p.category} · {p.location}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          {!p.isUserAdded && (
                            <label className="rounded bg-[#F3F7FB] px-2.5 py-1.5 font-semibold text-[#0756A5] hover:bg-[#071E43] hover:text-white cursor-pointer">
                              {hasPhoto ? 'Change Photo' : 'Upload Photo'}
                              <input
                                type="file"
                                accept="image/*"
                                className="sr-only"
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  if (file) {
                                    readFileAsDataUrl(file, (url) => {
                                      setMediaAsset(p.imageAssetKey, url);
                                      setSavedNotice(`Uploaded photo for "${p.title}".`);
                                    });
                                  }
                                }}
                              />
                            </label>
                          )}
                          {p.isUserAdded && (
                            <button
                              type="button"
                              onClick={() => removeCustomProject(p.id)}
                              className="text-red-700 hover:underline cursor-pointer"
                            >
                              Delete
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'documentation' && (
            <div className="space-y-6">
              <form
                onSubmit={handleAddDoc}
                className="rounded-lg border border-[#071E43]/12 bg-[#F3F7FB]/50 p-5 space-y-4"
              >
                <h3 className="font-display text-sm font-bold text-[#071E43]">
                  Upload Additional Documentation Photo
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={docTitle}
                    onChange={(e) => setDocTitle(e.target.value)}
                    placeholder="Documentation Title *"
                    className="rounded-md border border-[#071E43]/20 bg-white px-3 py-2 text-xs text-[#071E43]"
                  />
                  <select
                    value={docCategory}
                    onChange={(e) =>
                      setDocCategory(e.target.value as Exclude<DocumentationCategory, 'All'>)
                    }
                    className="rounded-md border border-[#071E43]/20 bg-white px-3 py-2 text-xs text-[#071E43]"
                  >
                    <option value="Project Documentation">Project Documentation</option>
                    <option value="Factory Visits">Factory Visits</option>
                    <option value="International Meetings">International Meetings</option>
                    <option value="Engineering Activities">Engineering Activities</option>
                    <option value="Site Inspection">Site Inspection</option>
                    <option value="Partnership Activities">Partnership Activities</option>
                  </select>
                </div>
                <input
                  type="text"
                  required
                  value={docLocation}
                  onChange={(e) => setDocLocation(e.target.value)}
                  placeholder="Location / Site *"
                  className="w-full rounded-md border border-[#071E43]/20 bg-white px-3 py-2 text-xs text-[#071E43]"
                />
                <textarea
                  required
                  rows={2}
                  value={docCaption}
                  onChange={(e) => setDocCaption(e.target.value)}
                  placeholder="Photo Caption & Context *"
                  className="w-full rounded-md border border-[#071E43]/20 bg-white px-3 py-2 text-xs text-[#071E43]"
                />
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <label className="inline-flex items-center gap-2 rounded border border-[#071E43]/20 bg-white px-3 py-1.5 text-xs font-semibold text-[#071E43] cursor-pointer">
                    <Upload className="h-3.5 w-3.5" />
                    <span>{docImg ? 'Photo Attached' : 'Select Photo File'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) readFileAsDataUrl(file, setDocImg);
                      }}
                    />
                  </label>
                  <button
                    type="submit"
                    className="rounded-md bg-[#071E43] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0756A5] cursor-pointer"
                  >
                    Add to Gallery
                  </button>
                </div>
              </form>

              <div className="space-y-2">
                {documentationItems.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between gap-3 rounded border border-[#071E43]/10 px-4 py-2.5 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-[#071E43] truncate">{doc.title}</p>
                      <p className="text-[#071E43]/60">
                        {doc.category} · {doc.location}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {!doc.isUserAdded && (
                        <label className="rounded bg-[#F3F7FB] px-2.5 py-1.5 font-semibold text-[#0756A5] hover:bg-[#071E43] hover:text-white cursor-pointer">
                          {mediaOverrides[doc.imageAssetKey] ? 'Replace Photo' : 'Upload Photo'}
                          <input
                            type="file"
                            accept="image/*"
                            className="sr-only"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                readFileAsDataUrl(file, (url) => {
                                  setMediaAsset(doc.imageAssetKey, url);
                                  setSavedNotice(`Uploaded documentation image for "${doc.title}".`);
                                });
                              }
                            }}
                          />
                        </label>
                      )}
                      {doc.isUserAdded && (
                        <button
                          type="button"
                          onClick={() => removeCustomDoc(doc.id)}
                          className="text-red-700 hover:underline cursor-pointer"
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div className="rounded-lg border border-[#071E43]/12 bg-[#F3F7FB]/50 p-5 space-y-3">
                <h3 className="font-display text-sm font-bold text-[#071E43]">
                  Configurable Contact Form Endpoint
                </h3>
                <p className="text-xs text-[#071E43]/70 leading-relaxed">
                  Connect a Formspree, Web3Forms, or custom Vercel Serverless API endpoint URL (or
                  set <code className="font-mono">VITE_CONTACT_ENDPOINT</code> in your deployment
                  environment) so inquiries submit directly from the website.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="url"
                    value={endpointDraft}
                    onChange={(e) => setEndpointDraft(e.target.value)}
                    placeholder="https://formspree.io/f/your-form-id"
                    className="flex-1 rounded-md border border-[#071E43]/20 bg-white px-3.5 py-2 text-xs text-[#071E43]"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setContactEndpoint(endpointDraft);
                      setSavedNotice('Contact endpoint saved.');
                    }}
                    className="rounded-md bg-[#071E43] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0756A5] cursor-pointer"
                  >
                    Save Endpoint
                  </button>
                </div>
              </div>

              <div className="rounded-lg border border-[#071E43]/12 bg-white p-5 space-y-4">
                <h3 className="font-display text-sm font-bold text-[#071E43]">
                  Export / Import Asset Configuration
                </h3>
                <p className="text-xs text-[#071E43]/70">
                  Export uploaded assets and project entries as JSON for portable backup across
                  browsers or deployments.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleExportJson}
                    className="inline-flex items-center gap-1.5 rounded-md border border-[#071E43]/20 px-4 py-2 text-xs font-semibold text-[#071E43] hover:bg-[#F3F7FB] cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Export Config JSON</span>
                  </button>

                  <label className="inline-flex items-center gap-1.5 rounded-md border border-[#071E43]/20 px-4 py-2 text-xs font-semibold text-[#071E43] hover:bg-[#F3F7FB] cursor-pointer">
                    <Upload className="h-3.5 w-3.5" />
                    <span>Import Config JSON</span>
                    <input
                      type="file"
                      accept="application/json"
                      className="sr-only"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          file.text().then((txt) => {
                            const ok = importConfigJson(txt);
                            setSavedNotice(
                              ok
                                ? 'Configuration imported successfully.'
                                : 'Invalid JSON file format.'
                            );
                          });
                        }
                      }}
                    />
                  </label>

                  <button
                    type="button"
                    onClick={() => {
                      resetAllCustomAssets();
                      setSavedNotice('All custom overrides reset to defaults.');
                    }}
                    className="inline-flex items-center gap-1.5 rounded-md border border-red-700/25 px-4 py-2 text-xs font-semibold text-red-700 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Reset Local Overrides</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
