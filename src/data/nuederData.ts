import {
  BusinessUnit,
  ClientItem,
  DirectorProfile,
  DocumentationItem,
  LegalityDocument,
  MediaSlotDefinition,
  PartnershipItem,
  ProductItem,
  ProjectItem,
  TimelineEvent,
} from '../types/nueder';

export const GENERATED_IMAGES = {
  hero: '/src/assets/images/hero_nueder_infrastructure_1797343080028.jpg',
  waterTreatment: '/src/assets/images/business_water_treatment_1797343081158.jpg',
  renewableEnergy: '/src/assets/images/business_renewable_energy_1797343082131.jpg',
  verticalTransport: '/src/assets/images/business_vertical_transport_1797343079674.jpg',
  telecommunication: '/src/assets/images/business_telecommunication_1797343082567.jpg',
  jakartaOffice: '/src/assets/images/about_jakarta_office_1797343083738.jpg',
} as const;

export const COMPANY_INFO = {
  name: 'PT NUEDER INDONESIA',
  shortName: 'NUEDER',
  tagline: 'Engineering Excellence. Integrated Solutions. Trusted Partnership.',
  established: 'January 28, 2005',
  establishedDateISO: '2005-01-28',
  businessFocus: 'Integrated Engineering & Technology Solutions',
  experience: 'More than two decades since establishment',
  office: {
    building: 'Wisma GKBI, 39th Floor',
    street: 'Jl. Jendral Sudirman Kav. 28',
    city: 'Jakarta Pusat, Indonesia',
  },
  phone: '+62 21 5799 8080',
  email: 'info@nueder-id.com',
  vision: 'As the reliable partnership that support our clients achieving their goals.',
  mission:
    'To Provide best quality engineering services, procurement, and construction, advanced technology products, spare parts, operation & maintenance services, and managed services.',
  industryCoverage: [
    'Commercial Building',
    'Transportation Infrastructure',
    'Water and Wastewater Treatment Facilities',
    'Renewable Energy',
    'Telecommunication',
    'IoT',
    'Mining',
    'Other Industries',
  ],
} as const;

export const DIRECTORS: DirectorProfile[] = [
  {
    id: 'mohamad-riyad',
    name: 'MOHAMAD RIYAD',
    role: 'Chief Executive Officer',
    initials: 'MR',
    imageAssetKey: 'director_mohamad_riyad',
    focus: 'Corporate Strategy, Executive Governance & Client Partnerships',
  },
  {
    id: 'biruni-akmali-syuhud',
    name: 'BIRUNI AKMALI SYUHUD',
    role: 'Chief Business Development Officer',
    initials: 'BA',
    imageAssetKey: 'director_biruni_akmali',
    focus: 'Strategic Expansion, Infrastructure Alliances & Commercial Growth',
  },
  {
    id: 'zulfebriansyah',
    name: 'ZULFEBRIANSYAH',
    role: 'Chief Technology Officer',
    initials: 'ZF',
    imageAssetKey: 'director_zulfebriansyah',
    focus: 'Value Engineering, Technical Design & Integrated Technology Systems',
  },
  {
    id: 'yahya-ayyasy',
    name: 'YAHYA AYYASY',
    role: 'Chief Marketing Officer',
    initials: 'YA',
    imageAssetKey: 'director_yahya_ayyasy',
    focus: 'Market Positioning, Brand Representation & Enterprise Engagement',
  },
];

export const BUSINESS_UNITS: BusinessUnit[] = [
  {
    id: 'water-treatment',
    number: '01',
    title: 'Water Treatment',
    shortTitle: 'Water Treatment',
    description:
      'Integrated water and wastewater treatment solutions, including engineering, procurement, installation, commissioning, and treatment systems.',
    capabilities: [
      'Industrial Water Treatment Plant',
      'Reverse Osmosis (RO) System',
      'Water Filtration Equipment',
      'Wastewater Treatment Facility (WWTP & MBBR)',
    ],
    imageAssetKey: 'business_water_treatment',
    defaultImage: GENERATED_IMAGES.waterTreatment,
    targetProductCategory: 'Water Treatment',
    targetProjectCategory: 'Water & Wastewater Treatment',
  },
  {
    id: 'renewable-energy',
    number: '02',
    title: 'Renewable Energy',
    shortTitle: 'Renewable Energy',
    description:
      'Engineering and project implementation solutions for renewable energy, waste-to-energy, biogas, and solar power infrastructure.',
    capabilities: [
      'Solar Power Plant Infrastructure',
      'Biogas Landfill & EGSB Systems',
      'Waste-to-Energy Facility',
      'Installation, Commissioning & Acceptance',
    ],
    imageAssetKey: 'business_renewable_energy',
    defaultImage: GENERATED_IMAGES.renewableEnergy,
    targetProductCategory: 'All',
    targetProjectCategory: 'Renewable Energy',
  },
  {
    id: 'vertical-transportation',
    number: '03',
    title: 'Building Vertical Transportation',
    shortTitle: 'Vertical Transportation',
    description:
      'Vertical transportation solutions for commercial buildings, residential developments, industrial facilities, and specialized infrastructure.',
    capabilities: [
      'Passenger Elevators',
      'Commercial Escalators',
      'Building Lift & Boiler Area Systems',
      'Industrial & Aircraft Hangar Doors',
    ],
    imageAssetKey: 'business_vertical_transportation',
    defaultImage: GENERATED_IMAGES.verticalTransport,
    targetProductCategory: 'Vertical Transportation',
    targetProjectCategory: 'Vertical Transportation',
  },
  {
    id: 'telecommunication',
    number: '04',
    title: 'Telecommunication',
    shortTitle: 'Telecommunication',
    description:
      'Telecommunication network solutions and managed services for small to medium-scale network infrastructure.',
    capabilities: [
      'Telecommunication Tower Infrastructure',
      'Fiber Optic Network Systems',
      'Network Equipment & Integration',
      'Managed Telecommunication Services',
    ],
    imageAssetKey: 'business_telecommunication',
    defaultImage: GENERATED_IMAGES.telecommunication,
    targetProductCategory: 'Building Automation',
    targetProjectCategory: 'Telecommunication',
  },
  {
    id: 'general-trading',
    number: '05',
    title: 'General Trading & Technology',
    shortTitle: 'General Trading',
    description:
      'Integrated procurement and supply of products, spare parts, and technology solutions to support industrial and commercial requirements.',
    capabilities: [
      'Industrial Equipment Procurement',
      'Engineered Spare Parts Supply',
      'IoT & Building Automation Systems',
      'Authorized Technology Distribution',
    ],
    imageAssetKey: 'business_general_trading',
    targetProductCategory: 'Medical Device — Enagic',
    targetProjectCategory: 'Internet of Things',
  },
];

export const PRODUCTS: ProductItem[] = [
  // Water Treatment Solutions
  {
    id: 'wt-plant',
    name: 'Industrial Water Treatment Plant',
    category: 'Water Treatment',
    summary:
      'Turnkey water purification engineering designed to deliver consistent process water quality for manufacturing and commercial facilities.',
    specifications: [
      'Custom capacity engineering & hydraulic sizing',
      'Pretreatment, clarification & multimedia filtration',
      'Full EPC installation & commissioning support',
    ],
    imageAssetKey: 'product_wt_plant',
  },
  {
    id: 'wt-ro',
    name: 'Reverse Osmosis (RO) System',
    category: 'Water Treatment',
    summary:
      'High-recovery membrane separation units engineered for pure water generation in industrial operations.',
    specifications: [
      'Multi-stage membrane configuration (e.g. 2x10 m³/h)',
      'Automated CIP & pressure monitoring controls',
      'High salt-rejection efficiency & low footprint',
    ],
    imageAssetKey: 'product_wt_ro',
  },
  {
    id: 'wt-wwtp',
    name: 'Wastewater Treatment System (WWTP)',
    category: 'Water Treatment',
    summary:
      'Biological and chemical effluent treatment plants utilizing Aerobic Tanks, IFAS, and MBBR technologies to meet environmental discharge standards.',
    specifications: [
      'IFAS / MBBR & EGSB anaerobic-aerobic configurations',
      'MEP works, filter erection & commissioning',
      'Scalable from 60 m³/day to 300 m³/h+ industrial flow',
    ],
    imageAssetKey: 'product_wt_wwtp',
  },
  {
    id: 'wt-filtration',
    name: 'Industrial Filtration System',
    category: 'Water Treatment',
    summary:
      'Precision sand, carbon, ultrafiltration, and cartridge filtration assemblies for raw water conditioning and polish stages.',
    specifications: [
      'Automated backwash valve sequencing',
      'Corrosion-resistant stainless steel & FRP vessels',
      'Modular skid integration for rapid site deployment',
    ],
    imageAssetKey: 'product_wt_filtration',
  },

  // Medical Device — Enagic
  {
    id: 'enagic-k8',
    name: 'Enagic Leveluk K8 (Kangen 8)',
    category: 'Medical Device — Enagic',
    partner: 'Enagic Japan',
    featured: true,
    summary:
      'Flagship 8-platinum-plated titanium electrode water ionizer engineered in Japan by Enagic for antioxidant alkaline and multi-purpose ionized water generation.',
    specifications: [
      '8 solid platinum-coated titanium electrode plates',
      'Produces 5 distinct water types (pH 2.5 to pH 11.5)',
      'Full-color LCD panel with multi-language voice guidance',
      'Auto-cleaning system & universal multi-voltage power supply',
    ],
    imageAssetKey: 'product_enagic_k8',
  },
  {
    id: 'enagic-super',
    name: 'Enagic Leveluk Super 501',
    category: 'Medical Device — Enagic',
    partner: 'Enagic Japan',
    featured: true,
    summary:
      'Heavy-duty commercial-grade ionizer built for high-volume institutional, hospitality, healthcare, and enterprise water environments.',
    specifications: [
      'Dual-cell configuration with 7 + 5 platinum-titanium plates',
      'Dedicated built-in electrolysis enhancer tank',
      'High-output continuous commercial flow rate',
      'Manufactured in Japan under strict medical-device quality standards',
    ],
    imageAssetKey: 'product_enagic_super',
  },
  {
    id: 'enagic-sd501',
    name: 'Enagic Leveluk SD501 & Commercial Series',
    category: 'Medical Device — Enagic',
    partner: 'Enagic Japan',
    summary:
      'Proven Enagic water treatment units offering reliable electrolysis performance for offices, clinics, and commercial facilities through PT Nueder Indonesia.',
    specifications: [
      '7-plate platinum-coated titanium electrolysis chamber',
      'Integrated high-grade water filtration cartridge',
      'Authorized distribution & after-sales technical support',
    ],
    imageAssetKey: 'product_enagic_sd501',
  },

  // Building Automation System
  {
    id: 'bas-smart-home-office',
    name: 'Smart Home & Office Automation Platform',
    category: 'Building Automation',
    summary:
      'Centralized Building Management System utilizing WiFi, NFC, GSM, and LoRaWAN connectivity to monitor and control facility electrical systems.',
    specifications: [
      'Unified monitoring of lighting, HVAC & electrical loads',
      'WiFi, NFC, GSM & LoRaWAN hybrid communication',
      'Real-time operational diagnostics & scheduling',
    ],
    imageAssetKey: 'product_bas_platform',
  },
  {
    id: 'bas-lorawan-switch',
    name: 'LoRaWAN Wall Switch',
    category: 'Building Automation',
    summary:
      'Long-range low-power wireless wall switch enabling retrofittable lighting and load control across multi-floor commercial properties.',
    specifications: [
      'Sub-GHz LoRaWAN wireless protocol',
      'Multi-gang tactile architectural finish',
      'Remote schedule & energy telemetry compatibility',
    ],
    imageAssetKey: 'product_bas_lorawan_switch',
  },
  {
    id: 'bas-scene-panel',
    name: 'Smart Scene Panel',
    category: 'Building Automation',
    summary:
      'Programmable architectural control panel allowing instant switching between preset lighting, climate, and meeting room scenes.',
    specifications: [
      'One-touch multi-device scene orchestration',
      'Flush wall-mount glass & anodized bezel',
      'Configurable per-zone access permissions',
    ],
    imageAssetKey: 'product_bas_scene_panel',
  },
  {
    id: 'bas-light-controller',
    name: 'Smart Light Controller',
    category: 'Building Automation',
    summary:
      'Intelligent dimming and switching controller designed to optimize commercial building illumination and reduce wasted energy.',
    specifications: [
      'Daylight harvesting & schedule-based dimming',
      'Overload & thermal protection circuitry',
      'Direct integration with occupancy sensors',
    ],
    imageAssetKey: 'product_bas_light_controller',
  },
  {
    id: 'bas-occupancy-sensor',
    name: 'Occupancy Sensor',
    category: 'Building Automation',
    summary:
      'Precision space-utilization detector that automates lighting and HVAC activation based on real-time room occupancy.',
    specifications: [
      '360-degree ceiling detection coverage',
      'Wireless low-maintenance battery or wired options',
      'Eliminates idle room energy consumption',
    ],
    imageAssetKey: 'product_bas_occupancy_sensor',
  },
  {
    id: 'bas-smart-button',
    name: 'Smart Button',
    category: 'Building Automation',
    summary:
      'Compact wireless trigger button for emergency alerts, service calls, or instant facility workflow automation.',
    specifications: [
      'Single, double & long-press action mapping',
      'Long-life battery with low-power sleep mode',
      'Flexible surface placement across offices & plants',
    ],
    imageAssetKey: 'product_bas_smart_button',
  },
  {
    id: 'bas-pir-light',
    name: 'PIR & Light Sensor',
    category: 'Building Automation',
    summary:
      'Dual passive-infrared motion and ambient lux sensor engineered for adaptive corridor, lobby, and workspace lighting.',
    specifications: [
      'Combined motion sensing & ambient lux measurement',
      'Adjustable sensitivity & hold-time thresholds',
      'Seamless LoRaWAN / BMS gateway reporting',
    ],
    imageAssetKey: 'product_bas_pir_light',
  },
  {
    id: 'bas-sound-sensor',
    name: 'Sound Level Sensor',
    category: 'Building Automation',
    summary:
      'Continuous acoustic decibel monitoring sensor for smart office comfort management, compliance, and industrial noise tracking.',
    specifications: [
      'Real-time dBA ambient acoustic telemetry',
      'Threshold alert notifications to BMS dashboard',
      'Compact wall/ceiling industrial housing',
    ],
    imageAssetKey: 'product_bas_sound_sensor',
  },

  // Vertical Transportation
  {
    id: 'vt-passenger-elevator',
    name: 'Passenger Elevator System',
    category: 'Vertical Transportation',
    summary:
      'High-performance machine-room and MRL passenger elevators engineered for high-rise commercial towers, apartments, and institutional buildings.',
    specifications: [
      'High-rise speed & destination control capability (up to 47+ floors)',
      'Regenerative drive energy efficiency',
      'Full supply, installation, testing & modernization',
    ],
    imageAssetKey: 'product_vt_elevator',
  },
  {
    id: 'vt-escalator',
    name: 'Commercial Escalator',
    category: 'Vertical Transportation',
    summary:
      'Heavy-duty public and commercial escalators built for continuous passenger flow in transit hubs, offices, and retail complexes.',
    specifications: [
      'Variable-frequency standby energy saving mode',
      'Comprehensive safety skirt & step-chain monitoring',
      'Stainless steel architectural balustrade options',
    ],
    imageAssetKey: 'product_vt_escalator',
  },
  {
    id: 'vt-stairlift',
    name: 'Handicap Stairlift',
    category: 'Vertical Transportation',
    summary:
      'Inclusive accessibility mobility lifts engineered for straight and curved staircases in public, healthcare, and corporate buildings.',
    specifications: [
      'Smooth rack-and-pinion or traction drive operation',
      'Foldable platform & safety obstruction sensors',
      'Compliant with international accessibility standards',
    ],
    imageAssetKey: 'product_vt_stairlift',
  },
  {
    id: 'vt-hangar-door',
    name: 'Industrial & Aircraft Hangar Door',
    category: 'Vertical Transportation',
    partner: 'Jewers Doors Ltd & IKS Construction Group',
    summary:
      'Large-span motorized hangar and industrial blast/acoustic doors engineered in collaboration with global specialists Jewers Doors Ltd and IKS Construction Group.',
    specifications: [
      'Custom wide-span aviation & heavy industrial engineering',
      'High wind-load structural stability & weather sealing',
      'Integrated motorized safety interlocks & control panels',
    ],
    imageAssetKey: 'product_vt_hangar_door',
  },
];

export const PROJECTS: ProjectItem[] = [
  // Vertical Transportation
  {
    id: 'proj-nipah',
    title: "Kalla's Nipah Office Projects",
    category: 'Vertical Transportation',
    location: 'Makassar, South Sulawesi',
    description:
      'Vertical transportation engineering and elevator system delivery for Kalla Group’s landmark commercial office development in Makassar.',
    imageAssetKey: 'project_nipah',
  },
  {
    id: 'proj-casa-domaine',
    title: "Lyman's Casa Domaine Luxurious Apartment",
    category: 'Vertical Transportation',
    location: 'Jakarta',
    description:
      'High-specification residential vertical transportation installation serving luxury high-rise apartment towers.',
    imageAssetKey: 'project_casa_domaine',
  },
  {
    id: 'proj-valmet-boiler',
    title: "Valmet's Power Plant Boiler Area",
    category: 'Vertical Transportation',
    location: 'Industrial Power Facility',
    description:
      'Heavy-duty industrial vertical lift engineering tailored for demanding power plant boiler area operational conditions.',
    imageAssetKey: 'project_valmet_boiler',
  },
  {
    id: 'proj-u-residence-3',
    title: 'U Residence 3 Karawaci (47 Floors)',
    category: 'Vertical Transportation',
    location: 'Tangerang, Banten',
    scale: '47 Floors',
    description:
      'High-rise vertical transportation engineering and deployment for the 47-story U Residence 3 residential tower in Karawaci.',
    imageAssetKey: 'project_u_residence_3',
  },
  {
    id: 'proj-27-kem-tower',
    title: '27 KEM Tower',
    category: 'Vertical Transportation',
    location: 'Kemayoran, Jakarta',
    description:
      'Commercial building lift and vertical mobility infrastructure installation at 27 KEM Tower, Kemayoran.',
    imageAssetKey: 'project_27_kem_tower',
  },

  // Water & Wastewater Treatment
  {
    id: 'proj-allnex-surabaya',
    title: 'WWTP, Aerobic Tanks & Construction Management — Allnex',
    category: 'Water & Wastewater Treatment',
    location: 'Surabaya, East Java',
    description:
      'Full wastewater treatment plant construction management, aerobic tank works, and process integration for Allnex industrial facility.',
    imageAssetKey: 'project_allnex_surabaya',
  },
  {
    id: 'proj-mmid-cibitung',
    title: 'WWTP MEP Works, Filter Erection & Commissioning — MMID',
    category: 'Water & Wastewater Treatment',
    location: 'Cibitung, Bekasi',
    description:
      'Mechanical, electrical, and plumbing (MEP) installation, industrial filter erection, and full commissioning at MMID Cibitung.',
    imageAssetKey: 'project_mmid_cibitung',
  },
  {
    id: 'proj-ro-cikarang',
    title: 'Pure Water 2x10 m³/h RO Plant with Pretreatment',
    category: 'Water & Wastewater Treatment',
    location: 'Cikarang, West Java',
    scale: '2 × 10 m³/h',
    description:
      'Engineering, procurement, and commissioning of dual-train 10 m³/h Reverse Osmosis pure water system complete with pretreatment stages.',
    imageAssetKey: 'project_ro_cikarang',
  },
  {
    id: 'proj-ifas-cikarang',
    title: 'WWTP IFAS Technology MBBR 300 m³/h',
    category: 'Water & Wastewater Treatment',
    location: 'Cikarang, West Java',
    scale: '300 m³/h',
    description:
      'High-capacity industrial wastewater treatment facility utilizing Integrated Fixed-Film Activated Sludge (IFAS) and MBBR biological process.',
    imageAssetKey: 'project_ifas_cikarang',
  },
  {
    id: 'proj-wwtp-makassar',
    title: 'Wastewater Treatment Plant 60 m³/day',
    category: 'Water & Wastewater Treatment',
    location: 'Makassar, South Sulawesi',
    scale: '60 m³/day',
    description:
      'Turnkey wastewater treatment system engineered to process 60 m³/day of facility effluent in compliance with environmental regulations.',
    imageAssetKey: 'project_wwtp_makassar',
  },

  // Renewable Energy
  {
    id: 'proj-wte-klaten',
    title: 'Waste-to-Energy Plant 200 m³/day — EGSB with Bio-CH4 Uses',
    category: 'Renewable Energy',
    location: 'Klaten, Central Java',
    scale: '200 m³/day',
    description:
      'Expanded Granular Sludge Bed (EGSB) anaerobic waste-to-energy installation capturing Bio-CH4 methane for productive energy recovery.',
    imageAssetKey: 'project_wte_klaten',
  },
  {
    id: 'proj-jatibarang',
    title: 'Technical Assistance for Biogas Landfill Power Plant (PLTSa) 1 MWth',
    category: 'Renewable Energy',
    location: 'Jatibarang, Semarang',
    scale: '1 MWth',
    description:
      'Specialized engineering and technical assistance for the 1 MWth landfill biogas power generation plant (PLTSa) in Jatibarang.',
    imageAssetKey: 'project_jatibarang',
  },
  {
    id: 'proj-solar-94',
    title: 'Solar Power Plant Installation, Commissioning & Acceptance (94 Locations)',
    category: 'Renewable Energy',
    location: '94 Locations Throughout Indonesia',
    scale: 'USD 13.6 Million · 94 Sites',
    description:
      'Nationwide solar power plant installation, rigorous commissioning, and formal acceptance execution across 94 locations throughout Indonesia.',
    imageAssetKey: 'project_solar_94',
  },

  // Telecommunication
  {
    id: 'proj-telecom-managed',
    title: 'Managed Service Telecommunication Network',
    category: 'Telecommunication',
    location: 'Indonesia',
    scale: 'Small to Medium Scale',
    description:
      'Comprehensive managed service operations, preventive maintenance, and network infrastructure reliability for small to medium-scale telecommunication networks.',
    imageAssetKey: 'project_telecom_managed',
  },

  // Internet of Things
  {
    id: 'proj-iot-bms',
    title: 'Building Management System (WiFi, NFC & GSM)',
    category: 'Internet of Things',
    location: 'Commercial & Industrial Facilities',
    description:
      'Integrated IoT Building Management System utilizing WiFi, NFC, and GSM networks for centralized monitoring and control of electronic and electrical equipment.',
    imageAssetKey: 'project_iot_bms',
  },
];

export const CLIENTS: ClientItem[] = [
  { id: 'krakatau-steel', name: 'Krakatau Steel', sector: 'Heavy Industry & Steel', imageAssetKey: 'client_krakatau_steel' },
  { id: 'lion-air', name: 'Lion Air', sector: 'Aviation & Hangar Infrastructure', imageAssetKey: 'client_lion_air' },
  { id: 'kpk', name: 'KPK', sector: 'Government Institution', imageAssetKey: 'client_kpk' },
  { id: 'untar', name: 'Universitas Tarumanagara', sector: 'Higher Education', imageAssetKey: 'client_untar' },
  { id: 'ui', name: 'Universitas Indonesia', sector: 'Higher Education', imageAssetKey: 'client_ui' },
  { id: 'untan', name: 'Universitas Tanjungpura', sector: 'Higher Education', imageAssetKey: 'client_untan' },
  { id: 'itb', name: 'Institut Teknologi Bandung', sector: 'Higher Education', imageAssetKey: 'client_itb' },
  { id: 'untad', name: 'Universitas Tadulako', sector: 'Higher Education', imageAssetKey: 'client_untad' },
  { id: 'loreal', name: "L'Oréal", sector: 'Manufacturing & FMCG', imageAssetKey: 'client_loreal' },
  { id: 'nestle', name: 'Nestlé', sector: 'Food & Beverage', imageAssetKey: 'client_nestle' },
  { id: 'garudafood', name: 'Garudafood', sector: 'Food & Beverage', imageAssetKey: 'client_garudafood' },
  { id: 'pln', name: 'PLN', sector: 'National Power Utility', imageAssetKey: 'client_pln' },
  { id: 'pjb', name: 'PJB', sector: 'Power Generation', imageAssetKey: 'client_pjb' },
  { id: 'allnex', name: 'Allnex', sector: 'Specialty Chemicals', imageAssetKey: 'client_allnex' },
  { id: 'organica', name: 'Organica', sector: 'Water Technology', imageAssetKey: 'client_organica' },
  { id: 'ptpn-x', name: 'PTPN X', sector: 'Agribusiness & Energy', imageAssetKey: 'client_ptpn_x' },
  { id: 'jawa-pos', name: 'Jawa Pos', sector: 'Media & Commercial', imageAssetKey: 'client_jawa_pos' },
  { id: 'campina', name: 'Campina', sector: 'Food & Cold Chain', imageAssetKey: 'client_campina' },
  { id: 'essar', name: 'ESSAR', sector: 'Industrial & Steel', imageAssetKey: 'client_essar' },
  { id: 'barry-callebaut', name: 'Barry Callebaut', sector: 'Food Manufacturing', imageAssetKey: 'client_barry_callebaut' },
  { id: 'rekind', name: 'Rekind', sector: 'EPC & Engineering', imageAssetKey: 'client_rekind' },
  { id: 'pontianak-post', name: 'Pontianak Post', sector: 'Media & Publishing', imageAssetKey: 'client_pontianak_post' },
  { id: 'kino', name: 'Kino', sector: 'Consumer Goods', imageAssetKey: 'client_kino' },
  { id: 'indah-kiat', name: 'Indah Kiat', sector: 'Pulp & Paper Industry', imageAssetKey: 'client_indah_kiat' },
  { id: 'medco-energi', name: 'MedcoEnergi', sector: 'Energy & Resources', imageAssetKey: 'client_medco_energi' },
  { id: 'goodyear', name: 'Goodyear', sector: 'Automotive & Tire Manufacturing', imageAssetKey: 'client_goodyear' },
];

export const GLOBAL_PARTNERSHIPS: PartnershipItem[] = [
  {
    id: 'jewers-doors',
    name: 'Jewers Doors Ltd',
    country: 'United Kingdom',
    focus: 'Authorized Representation & Hangar Door Engineering Systems',
    description:
      'Strategic international collaboration with UK-based Jewers Doors Ltd delivering high-specification aircraft hangar doors and specialized large-span industrial door solutions in Indonesia.',
    highlights: [
      'Authorized technical representation for aviation & hangar door systems',
      'Custom structural wind-load engineering and motorized drive integration',
      'Joint factory inspection, technical specification & site commissioning',
    ],
    logoAssetKey: 'partner_jewers_logo',
    certificateAssetKey: 'partner_jewers_cert',
    visitAssetKey: 'partner_jewers_visit',
  },
  {
    id: 'iks-construction',
    name: 'IKS Construction Group',
    country: 'International Partner',
    focus: 'Industrial Door Products & Specialized Building Solutions',
    description:
      'Dedicated partnership with IKS Construction Group providing precision-engineered industrial door products, heavy-duty logistics bay systems, and specialized commercial access infrastructure.',
    highlights: [
      'Industrial sectional, high-speed & heavy-duty facility doors',
      'Integrated value engineering for logistics and manufacturing plants',
      'End-to-end procurement, technical coordination & after-sales support',
    ],
    logoAssetKey: 'partner_iks_logo',
    certificateAssetKey: 'partner_iks_cert',
    visitAssetKey: 'partner_iks_visit',
  },
];

export const INTERNATIONAL_TIMELINE: TimelineEvent[] = [
  {
    id: 'kone-kunshan-2013',
    year: '2013',
    title: 'KONE Product Launching',
    location: 'Kunshan, China',
    region: 'East Asia',
    partner: 'KONE',
    description:
      'Participated in KONE’s regional product launching in Kunshan, aligning next-generation elevator engineering specifications with Indonesian high-rise building requirements.',
    coordinates: { x: 76, y: 38 },
  },
  {
    id: 'kone-factory-2013',
    year: '2013',
    title: 'KONE Factory Visits',
    location: 'Kunshan, China',
    region: 'East Asia',
    partner: 'KONE',
    description:
      'Comprehensive manufacturing line inspection, quality assurance verification, and engineering briefings at KONE production facilities.',
    coordinates: { x: 78, y: 40 },
  },
  {
    id: 'ssdp-singapore-2013',
    year: '2013',
    title: 'SSDP KONE Training',
    location: 'Singapore',
    region: 'Southeast Asia',
    partner: 'KONE',
    description:
      'Completed specialized technical training and certification workshops in Singapore focused on vertical transportation installation methodology and safety.',
    coordinates: { x: 72, y: 58 },
  },
  {
    id: 'valmet-chennai-2014',
    year: '2014',
    title: 'Valmet Technical Meeting',
    location: 'Chennai, India',
    region: 'South Asia',
    partner: 'Valmet',
    description:
      'Cross-border technical engineering coordination with Valmet teams in Chennai for industrial power plant boiler area vertical lift integration.',
    coordinates: { x: 63, y: 49 },
  },
  {
    id: 'otis-annual-asean',
    year: 'Annual Series',
    title: 'OTIS Annual Meetings',
    location: 'Thailand, Philippines & Singapore',
    region: 'Southeast Asia',
    partner: 'OTIS',
    description:
      'Ongoing regional executive and technical alignment across Southeast Asia—representing Indonesian infrastructure projects in Thailand, the Philippines, and Singapore.',
    coordinates: { x: 74, y: 52 },
  },
  {
    id: 'otis-china-visits',
    year: 'Customer Program',
    title: 'OTIS Customer Factory Visits',
    location: 'China',
    region: 'East Asia',
    partner: 'OTIS',
    description:
      'Hosted and accompanied Indonesian enterprise clients on technical factory visits in China to review elevator manufacturing, testing towers, and quality systems.',
    coordinates: { x: 75, y: 36 },
  },
];

export const INITIAL_DOCUMENTATION: DocumentationItem[] = [
  {
    id: 'doc-project-site',
    title: 'Industrial Facility & Process Plant Execution',
    category: 'Project Documentation',
    location: 'Cikarang & Surabaya',
    caption:
      'Field documentation slot for PT Nueder Indonesia WWTP, Reverse Osmosis, and industrial plant construction milestones.',
    imageAssetKey: 'doc_project_1',
  },
  {
    id: 'doc-factory-visit',
    title: 'International Manufacturing & Quality Audits',
    category: 'Factory Visits',
    location: 'Kunshan & China Facilities',
    caption:
      'Documentation of factory inspection visits with global vertical transportation and industrial door principals.',
    imageAssetKey: 'doc_factory_1',
  },
  {
    id: 'doc-intl-meeting',
    title: 'Regional Technical & Executive Conferences',
    category: 'International Meetings',
    location: 'Singapore, Thailand, Philippines & India',
    caption:
      'Engineering review sessions and annual regional meetings across Asia-Pacific partner hubs.',
    imageAssetKey: 'doc_meeting_1',
  },
  {
    id: 'doc-engineering',
    title: 'Value Engineering & MEP Design Review',
    category: 'Engineering Activities',
    location: 'Jakarta Engineering Office',
    caption:
      'Multidisciplinary engineering planning, cost estimation, and CAD/system integration review.',
    imageAssetKey: 'doc_engineering_1',
  },
  {
    id: 'doc-site-inspection',
    title: 'Commissioning & Site Acceptance Inspection',
    category: 'Site Inspection',
    location: 'Nationwide Project Sites',
    caption:
      'On-site testing, solar installation acceptance, and MEP commissioning verification.',
    imageAssetKey: 'doc_inspection_1',
  },
  {
    id: 'doc-partnership',
    title: 'Global Principal & Client Collaboration',
    category: 'Partnership Activities',
    location: 'Jakarta & United Kingdom',
    caption:
      'Partnership signing, technical transfer sessions, and client delegation programs.',
    imageAssetKey: 'doc_partnership_1',
  },
];

export const LEGALITY_DOCUMENTS: LegalityDocument[] = [
  {
    id: 'legal-deed',
    title: 'Deed of Establishment & Ministerial Approval',
    referenceNote: 'Corporate Legal Record — PDF Company Profile Page 7',
    pageSource: 'PDF Page 7',
    category: 'Corporate Deed & SK Kemenkumham',
    assetKey: 'legality_doc_1',
    pdfAssetKey: 'legality_pdf_1',
  },
  {
    id: 'legal-nib',
    title: 'Business Identification Number (NIB) & Operational Licensing',
    referenceNote: 'Business Registration Record — PDF Company Profile Page 8',
    pageSource: 'PDF Page 8',
    category: 'Licensing & Registration',
    assetKey: 'legality_doc_2',
    pdfAssetKey: 'legality_pdf_2',
  },
  {
    id: 'legal-tax-cert',
    title: 'Taxpayer Registration & Technical Qualification Records',
    referenceNote: 'Compliance & Qualification Record — PDF Company Profile Page 9',
    pageSource: 'PDF Page 9',
    category: 'Tax & Engineering Compliance',
    assetKey: 'legality_doc_3',
    pdfAssetKey: 'legality_pdf_3',
  },
];

export const MEDIA_SLOTS: MediaSlotDefinition[] = [
  { key: 'brand_logo_official', label: 'Official Nueder Company Logo (PNG/SVG)', group: 'Brand Identity' },
  { key: 'director_mohamad_riyad', label: 'Mohamad Riyad — Chief Executive Officer', group: 'Board of Directors' },
  { key: 'director_biruni_akmali', label: 'Biruni Akmali Syuhud — Chief Business Development Officer', group: 'Board of Directors' },
  { key: 'director_zulfebriansyah', label: 'Zulfebriansyah — Chief Technology Officer', group: 'Board of Directors' },
  { key: 'director_yahya_ayyasy', label: 'Yahya Ayyasy — Chief Marketing Officer', group: 'Board of Directors' },
  { key: 'business_general_trading', label: 'Business Unit 05 — General Trading & Technology Photo', group: 'Core Business' },
  { key: 'product_enagic_k8', label: 'Enagic Leveluk K8 Product Photo', group: 'Products & Solutions' },
  { key: 'product_enagic_super', label: 'Enagic Leveluk Super 501 Product Photo', group: 'Products & Solutions' },
  { key: 'product_enagic_sd501', label: 'Enagic Commercial Series Photo', group: 'Products & Solutions' },
  { key: 'partner_jewers_logo', label: 'Jewers Doors Ltd Logo', group: 'Global Partnership' },
  { key: 'partner_jewers_cert', label: 'Jewers Doors Partnership Certificate', group: 'Global Partnership' },
  { key: 'partner_jewers_visit', label: 'Jewers Doors Factory / Technical Photo', group: 'Global Partnership' },
  { key: 'partner_iks_logo', label: 'IKS Construction Group Logo', group: 'Global Partnership' },
  { key: 'partner_iks_cert', label: 'IKS Construction Partnership Certificate', group: 'Global Partnership' },
  { key: 'partner_iks_visit', label: 'IKS Construction Collaboration Photo', group: 'Global Partnership' },
  { key: 'legality_doc_1', label: 'Legality Document Page 7 Preview Image', group: 'Company Legality', acceptsPdf: true },
  { key: 'legality_doc_2', label: 'Legality Document Page 8 Preview Image', group: 'Company Legality', acceptsPdf: true },
  { key: 'legality_doc_3', label: 'Legality Document Page 9 Preview Image', group: 'Company Legality', acceptsPdf: true },
];
