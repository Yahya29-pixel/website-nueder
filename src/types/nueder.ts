export type Language = 'en' | 'id';

export interface BilingualText {
  en: string;
  id: string;
}

export type BusinessUnitId =
  | 'water-treatment'
  | 'renewable-energy'
  | 'vertical-transportation'
  | 'telecommunication'
  | 'general-trading'
  | 'enagic-distributor';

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
  titleId: string;
  shortTitle: string;
  shortTitleId: string;
  description: string;
  descriptionId: string;
  capabilities: string[];
  capabilitiesId: string[];
  imageAssetKey: string;
  defaultImage?: string;
  targetProductCategory: ProductCategory;
  targetProjectCategory: ProjectCategory;
}

export interface DirectorProfile {
  id: string;
  name: string;
  role: string;
  roleId: string;
  initials: string;
  imageAssetKey: string;
  focus: string;
  focusId: string;
}

export interface ProductItem {
  id: string;
  name: string;
  nameId: string;
  category: Exclude<ProductCategory, 'All'>;
  partner?: string;
  summary: string;
  summaryId: string;
  specifications: string[];
  specificationsId: string[];
  imageAssetKey: string;
  featured?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  titleId?: string;
  category: Exclude<ProjectCategory, 'All'>;
  location: string;
  scale?: string;
  description: string;
  descriptionId?: string;
  imageAssetKey: string;
  customImage?: string;
  gallery?: string[];
  isUserAdded?: boolean;
}

export interface ClientItem {
  id: string;
  name: string;
  sector: string;
  sectorId: string;
  imageAssetKey: string;
}

export interface PartnershipItem {
  id: string;
  name: string;
  country: string;
  countryId: string;
  focus: string;
  focusId: string;
  description: string;
  descriptionId: string;
  highlights: string[];
  highlightsId: string[];
  logoAssetKey: string;
  certificateAssetKey: string;
  visitAssetKey: string;
}

export interface TimelineEvent {
  id: string;
  year: string;
  yearId?: string;
  title: string;
  titleId: string;
  location: string;
  region: 'Asia-Pacific' | 'East Asia' | 'South Asia' | 'Southeast Asia';
  partner: string;
  description: string;
  descriptionId: string;
  coordinates: { x: number; y: number };
}

export interface DocumentationItem {
  id: string;
  title: string;
  titleId?: string;
  category: Exclude<DocumentationCategory, 'All'>;
  location: string;
  caption: string;
  captionId?: string;
  imageAssetKey: string;
  customImage?: string;
  isUserAdded?: boolean;
}

export interface LegalityDocument {
  id: string;
  title: string;
  titleId: string;
  referenceNote: string;
  referenceNoteId: string;
  pageSource: string;
  category: string;
  categoryId: string;
  assetKey: string;
  pdfAssetKey: string;
  defaultImage?: string;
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
