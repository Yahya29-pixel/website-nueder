export type BusinessUnitId =
  | 'water-treatment'
  | 'renewable-energy'
  | 'vertical-transportation'
  | 'telecommunication'
  | 'general-trading';

export type ProjectCategory =
  | 'All'
  | 'Vertical Transportation'
  | 'Water & Wastewater Treatment'
  | 'Renewable Energy'
  | 'Telecommunication'
  | 'Internet of Things';

export type ProductCategory =
  | 'All'
  | 'Water Treatment'
  | 'Medical Device — Enagic'
  | 'Building Automation'
  | 'Vertical Transportation';

export type DocumentationCategory =
  | 'All'
  | 'Project Documentation'
  | 'Factory Visits'
  | 'International Meetings'
  | 'Engineering Activities'
  | 'Site Inspection'
  | 'Partnership Activities';

export interface BusinessUnit {
  id: BusinessUnitId;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  capabilities: string[];
  imageAssetKey: string;
  defaultImage?: string;
  targetProductCategory: ProductCategory;
  targetProjectCategory: ProjectCategory;
}

export interface DirectorProfile {
  id: string;
  name: string;
  role: string;
  initials: string;
  imageAssetKey: string;
  focus: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'All'>;
  partner?: string;
  summary: string;
  specifications: string[];
  imageAssetKey: string;
  featured?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  location: string;
  scale?: string;
  description: string;
  imageAssetKey: string;
  customImage?: string;
  isUserAdded?: boolean;
}

export interface ClientItem {
  id: string;
  name: string;
  sector: string;
  imageAssetKey: string;
}

export interface PartnershipItem {
  id: string;
  name: string;
  country: string;
  focus: string;
  description: string;
  highlights: string[];
  logoAssetKey: string;
  certificateAssetKey: string;
  visitAssetKey: string;
}

export interface TimelineEvent {
  id: string;
  year: string;
  title: string;
  location: string;
  region: 'Asia-Pacific' | 'East Asia' | 'South Asia' | 'Southeast Asia';
  partner: string;
  description: string;
  coordinates: { x: number; y: number };
}

export interface DocumentationItem {
  id: string;
  title: string;
  category: Exclude<DocumentationCategory, 'All'>;
  location: string;
  caption: string;
  imageAssetKey: string;
  customImage?: string;
  isUserAdded?: boolean;
}

export interface LegalityDocument {
  id: string;
  title: string;
  referenceNote: string;
  pageSource: string;
  category: string;
  assetKey: string;
  pdfAssetKey: string;
}

export interface MediaSlotDefinition {
  key: string;
  label: string;
  group:
    | 'Brand Identity'
    | 'Board of Directors'
    | 'Core Business'
    | 'Products & Solutions'
    | 'Project Portfolio'
    | 'Global Partnership'
    | 'Documentation'
    | 'Company Legality'
    | 'Client Logos';
  acceptsPdf?: boolean;
}

export interface AssetStoreState {
  mediaOverrides: Record<string, string>;
  customProjects: ProjectItem[];
  customDocs: DocumentationItem[];
  contactEndpoint: string;
}
