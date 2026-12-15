import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_DOCUMENTATION,
  PROJECTS,
} from '../data/nuederData';
import {
  AssetStoreState,
  DocumentationItem,
  ProjectItem,
} from '../types/nueder';

const STORAGE_KEY = 'nueder_corporate_assets_v1';

const DEFAULT_STATE: AssetStoreState = {
  mediaOverrides: {},
  customProjects: [],
  customDocs: [],
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || '',
};

interface AssetContextValue {
  mediaOverrides: Record<string, string>;
  projects: ProjectItem[];
  documentationItems: DocumentationItem[];
  contactEndpoint: string;
  isAdminModalOpen: boolean;
  preselectedProductInquiry: string;
  setIsAdminModalOpen: (open: boolean) => void;
  setPreselectedProductInquiry: (subject: string) => void;
  setMediaAsset: (key: string, dataUrl: string) => void;
  removeMediaAsset: (key: string) => void;
  addCustomProject: (project: Omit<ProjectItem, 'id' | 'isUserAdded'>) => void;
  removeCustomProject: (id: string) => void;
  addCustomDoc: (doc: Omit<DocumentationItem, 'id' | 'isUserAdded'>) => void;
  removeCustomDoc: (id: string) => void;
  setContactEndpoint: (url: string) => void;
  exportConfigJson: () => string;
  importConfigJson: (jsonText: string) => boolean;
  resetAllCustomAssets: () => void;
}

const AssetContext = createContext<AssetContextValue | null>(null);

export const AssetProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AssetStoreState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<AssetStoreState>;
        return {
          mediaOverrides: parsed.mediaOverrides ?? {},
          customProjects: parsed.customProjects ?? [],
          customDocs: parsed.customDocs ?? [],
          contactEndpoint: parsed.contactEndpoint ?? (import.meta.env.VITE_CONTACT_ENDPOINT || ''),
        };
      }
    } catch {
      // Ignore storage read errors in restricted iframes
    }
    return DEFAULT_STATE;
  });

  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [preselectedProductInquiry, setPreselectedProductInquiry] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Handle quota exceeded silently without breaking UI
    }
  }, [state]);

  const setMediaAsset = (key: string, dataUrl: string) => {
    setState((prev) => ({
      ...prev,
      mediaOverrides: {
        ...prev.mediaOverrides,
        [key]: dataUrl,
      },
    }));
  };

  const removeMediaAsset = (key: string) => {
    setState((prev) => {
      const next = { ...prev.mediaOverrides };
      delete next[key];
      return { ...prev, mediaOverrides: next };
    });
  };

  const addCustomProject = (project: Omit<ProjectItem, 'id' | 'isUserAdded'>) => {
    const newProject: ProjectItem = {
      ...project,
      id: `custom-proj-${Date.now()}`,
      isUserAdded: true,
    };
    setState((prev) => ({
      ...prev,
      customProjects: [newProject, ...prev.customProjects],
    }));
  };

  const removeCustomProject = (id: string) => {
    setState((prev) => ({
      ...prev,
      customProjects: prev.customProjects.filter((p) => p.id !== id),
    }));
  };

  const addCustomDoc = (doc: Omit<DocumentationItem, 'id' | 'isUserAdded'>) => {
    const newDoc: DocumentationItem = {
      ...doc,
      id: `custom-doc-${Date.now()}`,
      isUserAdded: true,
    };
    setState((prev) => ({
      ...prev,
      customDocs: [newDoc, ...prev.customDocs],
    }));
  };

  const removeCustomDoc = (id: string) => {
    setState((prev) => ({
      ...prev,
      customDocs: prev.customDocs.filter((d) => d.id !== id),
    }));
  };

  const setContactEndpoint = (url: string) => {
    setState((prev) => ({ ...prev, contactEndpoint: url }));
  };

  const exportConfigJson = () => JSON.stringify(state, null, 2);

  const importConfigJson = (jsonText: string): boolean => {
    try {
      const parsed = JSON.parse(jsonText) as Partial<AssetStoreState>;
      setState({
        mediaOverrides: parsed.mediaOverrides ?? {},
        customProjects: Array.isArray(parsed.customProjects) ? parsed.customProjects : [],
        customDocs: Array.isArray(parsed.customDocs) ? parsed.customDocs : [],
        contactEndpoint: typeof parsed.contactEndpoint === 'string' ? parsed.contactEndpoint : '',
      });
      return true;
    } catch {
      return false;
    }
  };

  const resetAllCustomAssets = () => {
    setState(DEFAULT_STATE);
  };

  const projects = [...state.customProjects, ...PROJECTS];
  const documentationItems = [...state.customDocs, ...INITIAL_DOCUMENTATION];

  return (
    <AssetContext.Provider
      value={{
        mediaOverrides: state.mediaOverrides,
        projects,
        documentationItems,
        contactEndpoint: state.contactEndpoint,
        isAdminModalOpen,
        preselectedProductInquiry,
        setIsAdminModalOpen,
        setPreselectedProductInquiry,
        setMediaAsset,
        removeMediaAsset,
        addCustomProject,
        removeCustomProject,
        addCustomDoc,
        removeCustomDoc,
        setContactEndpoint,
        exportConfigJson,
        importConfigJson,
        resetAllCustomAssets,
      }}
    >
      {children}
    </AssetContext.Provider>
  );
};

export function useAssets(): AssetContextValue {
  const ctx = useContext(AssetContext);
  if (!ctx) {
    throw new Error('useAssets must be used inside AssetProvider');
  }
  return ctx;
}
