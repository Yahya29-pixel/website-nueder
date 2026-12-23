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
  jakartaOffice: '/src/assets/images/wisma_gkbi_office_1797577725006.jpg',
} as const;

export const COMPANY_INFO = {
  name: 'PT NUEDER INDONESIA',
  shortName: 'NUEDER',
  tagline: 'Engineering Excellence. Integrated Solutions. Trusted Partnership.',
  taglineId: 'Keunggulan Rekayasa. Solusi Terintegrasi. Kemitraan Tepercaya.',
  established: 'November 2003',
  establishedId: 'November 2003',
  establishedYear: 2003,
  establishedDateISO: '2003-11',
  businessFocus: 'Integrated Engineering & Technology Solutions',
  businessFocusId: 'Solusi Rekayasa & Teknologi Terintegrasi',
  experience: 'More than two decades since establishment',
  experienceId: 'Lebih dari dua dekade sejak didirikan',
  office: {
    building: 'Wisma GKBI, 39th Floor',
    street: 'Jl. Jendral Sudirman Kav. 28',
    city: 'Jakarta Pusat, Indonesia',
  },
  phone: '+62 21 5799 8080',
  whatsapp: {
    display: '0812-8181-9370',
    international: '+62 812-8181-9370',
    number: '6281281819370',
    url: 'https://wa.me/6281281819370',
  },
  email: 'info@nueder-id.com',
  vision: 'As the reliable partnership that support our clients achieving their goals.',
  visionId: 'Menjadi mitra tepercaya yang mendukung klien dalam mencapai tujuannya.',
  mission:
    'To Provide best quality engineering services, procurement, and construction, advanced technology products, spare parts, operation & maintenance services, and managed services.',
  missionId:
    'Menyediakan layanan rekayasa, pengadaan, dan konstruksi (EPC) berkualitas terbaik, produk teknologi mutakhir, suku cadang, layanan operasi & pemeliharaan, serta layanan terkelola (managed services).',
  industryCoverage: [
    { en: 'Commercial Building', id: 'Bangunan Komersial' },
    { en: 'Transportation Infrastructure', id: 'Infrastruktur Transportasi' },
    {
      en: 'Water and Wastewater Treatment Facilities',
      id: 'Fasilitas Pengolahan Air & Air Limbah',
    },
    { en: 'Other Industries', id: 'Industri Lainnya' },
  ],
} as const;

export const DIRECTORS: DirectorProfile[] = [
  {
    id: 'mohamad-riyad',
    name: 'MOHAMAD RIYAD',
    role: 'Chief Executive Officer',
    roleId: 'Direktur Utama (CEO)',
    initials: 'MR',
    imageAssetKey: 'director_mohamad_riyad',
    focus: 'Corporate Strategy, Executive Governance & Client Partnerships',
    focusId: 'Strategi Korporasi, Tata Kelola Eksekutif & Kemitraan Klien',
  },
  {
    id: 'biruni-akmali-syuhud',
    name: 'BIRUNI AKMALI SYUHUD',
    role: 'Chief Business Development Officer',
    roleId: 'Direktur Pengembangan Bisnis (CBDO)',
    initials: 'BA',
    imageAssetKey: 'director_biruni_akmali',
    focus: 'Strategic Expansion, Infrastructure Alliances & Commercial Growth',
    focusId: 'Ekspansi Strategis, Aliansi Infrastruktur & Pertumbuhan Komersial',
  },
  {
    id: 'zulfebriansyah',
    name: 'ZULFEBRIANSYAH',
    role: 'Chief Technology Officer',
    roleId: 'Direktur Teknologi (CTO)',
    initials: 'ZF',
    imageAssetKey: 'director_zulfebriansyah',
    focus: 'Value Engineering, Technical Design & Integrated Technology Systems',
    focusId: 'Value Engineering, Perancangan Teknis & Sistem Teknologi Terintegrasi',
  },
  {
    id: 'yahya-ayyasy',
    name: 'YAHYA AYYASY',
    role: 'Chief Marketing Officer',
    roleId: 'Direktur Pemasaran (CMO)',
    initials: 'YA',
    imageAssetKey: 'director_yahya_ayyasy',
    focus: 'Market Positioning, Brand Representation & Enterprise Engagement',
    focusId: 'Pemosisian Pasar, Representasi Merek & Keterlibatan Klien Korporasi',
  },
];

export const BUSINESS_UNITS: BusinessUnit[] = [
  {
    id: 'water-treatment',
    number: '01',
    title: 'Water Treatment',
    titleId: 'Pengolahan Air (Water Treatment)',
    shortTitle: 'Water Treatment',
    shortTitleId: 'Pengolahan Air',
    description:
      'Integrated water and wastewater treatment solutions, including engineering, procurement, installation, commissioning, and treatment systems.',
    descriptionId:
      'Solusi pengolahan air bersih dan air limbah terintegrasi, mencakup rekayasa teknis, pengadaan, instalasi, komisioning, dan sistem pengolahan.',
    capabilities: [
      'Industrial Water Treatment Plant',
      'Reverse Osmosis (RO) System',
      'Water Filtration Equipment',
      'Wastewater Treatment Facility (WWTP & MBBR)',
    ],
    capabilitiesId: [
      'Instalasi Pengolahan Air Industri (WTP)',
      'Sistem Reverse Osmosis (RO)',
      'Peralatan Filtrasi Air Industri',
      'Fasilitas Pengolahan Air Limbah (WWTP & MBBR)',
    ],
    imageAssetKey: 'business_water_treatment',
    defaultImage: GENERATED_IMAGES.waterTreatment,
    targetProductCategory: 'Water Treatment',
    targetProjectCategory: 'All',
  },
  {
    id: 'vertical-transportation',
    number: '02',
    title: 'Building Vertical Transportation',
    titleId: 'Transportasi Vertikal Gedung',
    shortTitle: 'Vertical Transportation',
    shortTitleId: 'Transportasi Vertikal',
    description:
      'Vertical transportation solutions for commercial buildings, residential developments, industrial facilities, and specialized infrastructure.',
    descriptionId:
      'Solusi transportasi vertikal untuk gedung komersial, pengembangan residensial, fasilitas industri, dan infrastruktur khusus.',
    capabilities: [
      'Passenger Elevators',
      'Commercial Escalators',
      'Building Lift & Boiler Area Systems',
    ],
    capabilitiesId: [
      'Elevator Penumpang Gedung Bertingkat',
      'Eskalator Komersial',
      'Lift Gedung & Area Boiler Industri',
    ],
    imageAssetKey: 'business_vertical_transportation',
    defaultImage: GENERATED_IMAGES.verticalTransport,
    targetProductCategory: 'Vertical Transportation',
    targetProjectCategory: 'Vertical Transportation',
  },
  {
    id: 'general-trading',
    number: '03',
    title: 'General Trading & Technology',
    titleId: 'Perdagangan Umum & Teknologi',
    shortTitle: 'General Trading',
    shortTitleId: 'Perdagangan Umum',
    description:
      'Integrated procurement and supply of products, spare parts, and technology solutions to support industrial and commercial requirements.',
    descriptionId:
      'Pengadaan terintegrasi dan pasokan produk, suku cadang, serta solusi teknologi untuk mendukung kebutuhan industri dan komersial.',
    capabilities: [
      'Industrial Equipment Procurement',
      'Engineered Spare Parts Supply',
      'Industrial & Aircraft Hangar Doors',
      'Diesel Generator Set',
      'Authorized Technology Supply',
    ],
    capabilitiesId: [
      'Pengadaan Peralatan Industri',
      'Pasokan Suku Cadang Rekayasa',
      'Pintu Industri & Hanggar Pesawat',
      'Diesel Generator Set',
      'Pasokan Solusi Teknologi Resmi',
    ],
    imageAssetKey: 'business_general_trading',
    defaultImage: '/assets/aistudio/image_7ba72647.png',
    targetProductCategory: 'Building Automation',
    targetProjectCategory: 'All',
  },
  {
    id: 'enagic-distributor',
    number: '04',
    title: 'Enagic Official Distributor',
    titleId: 'Distributor Resmi Enagic',
    shortTitle: 'Enagic Distributor',
    shortTitleId: 'Distributor Enagic',
    description:
      "Authorized distribution, procurement, and technical support of Enagic Japan's water ionization and medical-grade filtration systems for commercial and institutional clients.",
    descriptionId:
      'Distribusi resmi, pengadaan, serta dukungan teknis sistem ionisasi air dan filtrasi berstandar medis dari Enagic Jepang untuk klien komersial dan institusional.',
    capabilities: [
      'Enagic Leveluk K8 & Super 501 Series',
      'Japanese Water Ionization Technology',
      'Radiation Shield',
      'Commercial & Institutional Supply',
      'Authorized Technical & Maintenance Support',
    ],
    capabilitiesId: [
      'Seri Enagic Leveluk K8 & Super 501',
      'Teknologi Ionisasi Air Jepang',
      'Radiation Shield',
      'Pasokan Komersial & Institusional',
      'Dukungan Teknis & Pemeliharaan Resmi',
    ],
    imageAssetKey: 'business_enagic_distributor',
    defaultImage: '/assets/aistudio/image_7d10198d.png',
    targetProductCategory: 'Water Treatment',
    targetProjectCategory: 'All',
  },
];

export const PRODUCTS: ProductItem[] = [
  // Water Treatment Solutions
  {
    id: 'wt-plant',
    name: 'Industrial Water Treatment Plant',
    nameId: 'Instalasi Pengolahan Air Industri (WTP)',
    category: 'Water Treatment',
    summary:
      'Turnkey water purification engineering designed to deliver consistent process water quality for manufacturing and commercial facilities.',
    summaryId:
      'Rekayasa pemurnian air siap pakai yang dirancang untuk menghadirkan kualitas air proses yang konsisten bagi fasilitas manufaktur dan komersial.',
    specifications: [
      'Custom capacity engineering & hydraulic sizing',
      'Pretreatment, clarification & multimedia filtration',
      'Full EPC installation & commissioning support',
    ],
    specificationsId: [
      'Rekayasa kapasitas & perhitungan hidraulik khusus',
      'Pra-pengolahan, klarifikasi & filtrasi multimedia',
      'Instalasi EPC penuh & dukungan komisioning',
    ],
    imageAssetKey: 'product_wt_plant',
  },
  {
    id: 'wt-ro',
    name: 'Reverse Osmosis (RO) System',
    nameId: 'Sistem Reverse Osmosis (RO)',
    category: 'Water Treatment',
    summary:
      'High-recovery membrane separation units engineered for pure water generation in industrial operations.',
    summaryId:
      'Unit pemisahan membran berdaya pulih tinggi yang dirancang untuk menghasilkan air murni pada operasional industri.',
    specifications: [
      'Multi-stage membrane configuration (e.g. 2x10 m³/h)',
      'Automated CIP & pressure monitoring controls',
      'High salt-rejection efficiency & low footprint',
    ],
    specificationsId: [
      'Konfigurasi membran multi-tahap (mis. 2x10 m³/jam)',
      'Kontrol pemantauan tekanan & CIP otomatis',
      'Efisiensi penolakan garam tinggi & desain ringkas',
    ],
    imageAssetKey: 'product_wt_ro',
  },
  {
    id: 'wt-wwtp',
    name: 'Wastewater Treatment System (WWTP)',
    nameId: 'Sistem Pengolahan Air Limbah (WWTP)',
    category: 'Water Treatment',
    summary:
      'Biological and chemical effluent treatment plants utilizing Aerobic Tanks, IFAS, and MBBR technologies to meet environmental discharge standards.',
    summaryId:
      'Instalasi pengolahan limbah cair biologis dan kimia menggunakan Tangki Aerobik, IFAS, dan teknologi MBBR sesuai baku mutu lingkungan.',
    specifications: [
      'IFAS / MBBR & EGSB anaerobic-aerobic configurations',
      'MEP works, filter erection & commissioning',
      'Scalable from 60 m³/day to 300 m³/h+ industrial flow',
    ],
    specificationsId: [
      'Konfigurasi anaerobik-aerobik IFAS / MBBR & EGSB',
      'Pekerjaan MEP, pemasangan filter & komisioning',
      'Skalabel mulai 60 m³/hari hingga 300 m³/jam+ aliran industri',
    ],
    imageAssetKey: 'product_wt_wwtp',
  },
  {
    id: 'wt-filtration',
    name: 'Industrial Filtration System',
    nameId: 'Sistem Filtrasi Industri',
    category: 'Water Treatment',
    summary:
      'Precision sand, carbon, ultrafiltration, and cartridge filtration assemblies for raw water conditioning and polish stages.',
    summaryId:
      'Rangkaian filtrasi pasir, karbon, ultrafiltrasi, dan kartrid presisi untuk pengkondisian air baku hingga tahap pemurnian akhir.',
    specifications: [
      'Automated backwash valve sequencing',
      'Corrosion-resistant stainless steel & FRP vessels',
      'Modular skid integration for rapid site deployment',
    ],
    specificationsId: [
      'Pengurutan katup backwash otomatis',
      'Tangki baja tahan karat & FRP tahan korosi',
      'Integrasi skid modular untuk pemasangan cepat di lokasi',
    ],
    imageAssetKey: 'product_wt_filtration',
  },

  // Building Automation System
  {
    id: 'bas-smart-home-office',
    name: 'Smart Home & Office Automation Platform',
    nameId: 'Platform Otomasi Smart Home & Office',
    category: 'Building Automation',
    summary:
      'Centralized Building Management System utilizing WiFi, NFC, GSM, and LoRaWAN connectivity to monitor and control facility electrical systems.',
    summaryId:
      'Sistem Manajemen Gedung terpusat menggunakan konektivitas WiFi, NFC, GSM, dan LoRaWAN untuk memantau dan mengendalikan sistem kelistrikan fasilitas.',
    specifications: [
      'Unified monitoring of lighting, HVAC & electrical loads',
      'WiFi, NFC, GSM & LoRaWAN hybrid communication',
      'Real-time operational diagnostics & scheduling',
    ],
    specificationsId: [
      'Pemantauan terpadu pencahayaan, HVAC & beban listrik',
      'Komunikasi hibrida WiFi, NFC, GSM & LoRaWAN',
      'Diagnostik operasional & penjadwalan waktu nyata',
    ],
    imageAssetKey: 'product_bas_platform',
  },
  {
    id: 'bas-lorawan-switch',
    name: 'LoRaWAN Wall Switch',
    nameId: 'Sakelar Dinding LoRaWAN',
    category: 'Building Automation',
    summary:
      'Long-range low-power wireless wall switch enabling retrofittable lighting and load control across multi-floor commercial properties.',
    summaryId:
      'Sakelar dinding nirkabel jarak jauh berdaya rendah untuk kontrol pencahayaan dan beban yang mudah dipasang pada properti komersial bertingkat.',
    specifications: [
      'Sub-GHz LoRaWAN wireless protocol',
      'Multi-gang tactile architectural finish',
      'Remote schedule & energy telemetry compatibility',
    ],
    specificationsId: [
      'Protokol nirkabel Sub-GHz LoRaWAN',
      'Desain arsitektural taktil multi-gang',
      'Kompatibel dengan penjadwalan & telemetri energi jarak jauh',
    ],
    imageAssetKey: 'product_bas_lorawan_switch',
  },
  {
    id: 'bas-scene-panel',
    name: 'Smart Scene Panel',
    nameId: 'Panel Skenario Pintar (Smart Scene Panel)',
    category: 'Building Automation',
    summary:
      'Programmable architectural control panel allowing instant switching between preset lighting, climate, and meeting room scenes.',
    summaryId:
      'Panel kontrol arsitektural terprogram untuk perpindahan instan antar skenario pencahayaan, iklim ruangan, dan ruang rapat.',
    specifications: [
      'One-touch multi-device scene orchestration',
      'Flush wall-mount glass & anodized bezel',
      'Configurable per-zone access permissions',
    ],
    specificationsId: [
      'Orkestrasi multi-perangkat satu sentuhan',
      'Panel kaca rata dinding & bingkai anodized',
      'Hak akses yang dapat dikonfigurasi per zona',
    ],
    imageAssetKey: 'product_bas_scene_panel',
  },
  {
    id: 'bas-light-controller',
    name: 'Smart Light Controller',
    nameId: 'Pengendali Lampu Pintar (Smart Light Controller)',
    category: 'Building Automation',
    summary:
      'Intelligent dimming and switching controller designed to optimize commercial building illumination and reduce wasted energy.',
    summaryId:
      'Pengendali peredupan dan sakelar cerdas untuk mengoptimalkan pencahayaan gedung komersial serta menekan pemborosan energi.',
    specifications: [
      'Daylight harvesting & schedule-based dimming',
      'Overload & thermal protection circuitry',
      'Direct integration with occupancy sensors',
    ],
    specificationsId: [
      'Penyesuaian cahaya alami & peredupan terjadwal',
      'Sirkuit proteksi beban berlebih & termal',
      'Integrasi langsung dengan sensor okupansi',
    ],
    imageAssetKey: 'product_bas_light_controller',
  },
  {
    id: 'bas-occupancy-sensor',
    name: 'Occupancy Sensor',
    nameId: 'Sensor Okupansi Ruangan',
    category: 'Building Automation',
    summary:
      'Precision space-utilization detector that automates lighting and HVAC activation based on real-time room occupancy.',
    summaryId:
      'Detektor pemanfaatan ruang presisi yang mengotomatiskan aktivasi pencahayaan dan HVAC berdasarkan keberadaan penghuni secara langsung.',
    specifications: [
      '360-degree ceiling detection coverage',
      'Wireless low-maintenance battery or wired options',
      'Eliminates idle room energy consumption',
    ],
    specificationsId: [
      'Cakupan deteksi plafon 360 derajat',
      'Opsi baterai nirkabel hemat perawatan atau kabel',
      'Menghilangkan konsumsi energi ruangan kosong',
    ],
    imageAssetKey: 'product_bas_occupancy_sensor',
  },
  {
    id: 'bas-smart-button',
    name: 'Smart Button',
    nameId: 'Tombol Pintar (Smart Button)',
    category: 'Building Automation',
    summary:
      'Compact wireless trigger button for emergency alerts, service calls, or instant facility workflow automation.',
    summaryId:
      'Tombol pemicu nirkabel ringkas untuk peringatan darurat, panggilan layanan, atau otomatisasi alur kerja fasilitas secara instan.',
    specifications: [
      'Single, double & long-press action mapping',
      'Long-life battery with low-power sleep mode',
      'Flexible surface placement across offices & plants',
    ],
    specificationsId: [
      'Pemetaan aksi tekan tunggal, ganda & tahan lama',
      'Baterai tahan lama dengan mode hemat daya',
      'Penempatan fleksibel di area kantor maupun pabrik',
    ],
    imageAssetKey: 'product_bas_smart_button',
  },
  {
    id: 'bas-pir-light',
    name: 'PIR & Light Sensor',
    nameId: 'Sensor PIR & Cahaya',
    category: 'Building Automation',
    summary:
      'Dual passive-infrared motion and ambient lux sensor engineered for adaptive corridor, lobby, and workspace lighting.',
    summaryId:
      'Sensor ganda gerak inframerah pasif dan tingkat pencahayaan (lux) untuk pencahayaan adaptif koridor, lobi, dan ruang kerja.',
    specifications: [
      'Combined motion sensing & ambient lux measurement',
      'Adjustable sensitivity & hold-time thresholds',
      'Seamless LoRaWAN / BMS gateway reporting',
    ],
    specificationsId: [
      'Gabungan deteksi gerak & pengukuran intensitas cahaya',
      'Sensitivitas & durasi tunda yang dapat disesuaikan',
      'Pelaporan mulus ke gateway LoRaWAN / BMS',
    ],
    imageAssetKey: 'product_bas_pir_light',
  },
  {
    id: 'bas-sound-sensor',
    name: 'Sound Level Sensor',
    nameId: 'Sensor Tingkat Kebisingan (Sound Level)',
    category: 'Building Automation',
    summary:
      'Continuous acoustic decibel monitoring sensor for smart office comfort management, compliance, and industrial noise tracking.',
    summaryId:
      'Sensor pemantau desibel akustik berkelanjutan untuk kenyamanan kantor pintar, kepatuhan regulasi, dan pemantauan kebisingan industri.',
    specifications: [
      'Real-time dBA ambient acoustic telemetry',
      'Threshold alert notifications to BMS dashboard',
      'Compact wall/ceiling industrial housing',
    ],
    specificationsId: [
      'Telemetri akustik lingkungan dBA secara real-time',
      'Notifikasi ambang batas ke dasbor BMS',
      'Casing industri ringkas untuk dinding/plafon',
    ],
    imageAssetKey: 'product_bas_sound_sensor',
  },

  // Vertical Transportation
  {
    id: 'vt-passenger-elevator',
    name: 'Passenger Elevator System',
    nameId: 'Sistem Elevator Penumpang',
    category: 'Vertical Transportation',
    summary:
      'High-performance machine-room and MRL passenger elevators engineered for high-rise commercial towers, apartments, and institutional buildings.',
    summaryId:
      'Elevator penumpang dengan ruang mesin maupun MRL berkinerja tinggi untuk menara komersial bertingkat, apartemen, dan gedung institusi.',
    specifications: [
      'High-rise speed & destination control capability (up to 47+ floors)',
      'Regenerative drive energy efficiency',
      'Full supply, installation, testing & modernization',
    ],
    specificationsId: [
      'Kecepatan gedung tinggi & kontrol destinasi (hingga 47+ lantai)',
      'Efisiensi energi dengan penggerak regeneratif',
      'Pengadaan penuh, instalasi, pengujian & modernisasi',
    ],
    imageAssetKey: 'product_vt_elevator',
  },
  {
    id: 'vt-escalator',
    name: 'Commercial Escalator',
    nameId: 'Eskalator Komersial',
    category: 'Vertical Transportation',
    summary:
      'Heavy-duty public and commercial escalators built for continuous passenger flow in transit hubs, offices, and retail complexes.',
    summaryId:
      'Eskalator publik dan komersial tugas berat untuk arus penumpang berkelanjutan di pusat transit, perkantoran, dan kompleks ritel.',
    specifications: [
      'Variable-frequency standby energy saving mode',
      'Comprehensive safety skirt & step-chain monitoring',
      'Stainless steel architectural balustrade options',
    ],
    specificationsId: [
      'Mode hemat energi siaga frekuensi variabel',
      'Pemantauan pengaman skirt & rantai anak tangga lengkap',
      'Pilihan langkan arsitektural baja tahan karat',
    ],
    imageAssetKey: 'product_vt_escalator',
  },
  {
    id: 'vt-stairlift',
    name: 'Handicap Stairlift',
    nameId: 'Stairlift Aksesibilitas (Handicap Stairlift)',
    category: 'Vertical Transportation',
    summary:
      'Inclusive accessibility mobility lifts engineered for straight and curved staircases in public, healthcare, and corporate buildings.',
    summaryId:
      'Lift mobilitas aksesibilitas inklusif yang dirancang untuk tangga lurus maupun melengkung di fasilitas publik, kesehatan, dan gedung korporasi.',
    specifications: [
      'Smooth rack-and-pinion or traction drive operation',
      'Foldable platform & safety obstruction sensors',
      'Compliant with international accessibility standards',
    ],
    specificationsId: [
      'Operasi penggerak rack-and-pinion atau traksi yang halus',
      'Platform lipat & sensor halangan keselamatan',
      'Sesuai standar aksesibilitas internasional',
    ],
    imageAssetKey: 'product_vt_stairlift',
  },
  {
    id: 'vt-hangar-door',
    name: 'Industrial & Aircraft Hangar Door',
    nameId: 'Pintu Industri & Hanggar Pesawat',
    category: 'Vertical Transportation',
    summary:
      'Large-span motorized hangar and industrial blast/acoustic doors engineered for aviation maintenance complexes and heavy industrial facilities.',
    summaryId:
      'Pintu hanggar bermotor bentang lebar dan pintu industri khusus untuk kompleks perawatan pesawat dan fasilitas industri berat.',
    specifications: [
      'Custom wide-span aviation & heavy industrial engineering',
      'High wind-load structural stability & weather sealing',
      'Integrated motorized safety interlocks & control panels',
    ],
    specificationsId: [
      'Rekayasa bentang lebar khusus aviasi & industri berat',
      'Stabilitas struktur terhadap beban angin tinggi & segel cuaca',
      'Interlock keselamatan bermotor & panel kontrol terintegrasi',
    ],
    imageAssetKey: 'product_vt_hangar_door',
  },
];

export const PROJECTS: ProjectItem[] = [
  // Vertical Transportation
  {
    id: 'proj-nipah',
    title: "Kalla's Nipah Office Projects",
    titleId: 'Proyek Perkantoran Nipah — Kalla Group',
    category: 'Vertical Transportation',
    location: 'Makassar, South Sulawesi',
    description:
      'Vertical transportation engineering and elevator system delivery for Kalla Group’s landmark commercial office development in Makassar.',
    descriptionId:
      'Rekayasa transportasi vertikal dan penyediaan sistem elevator untuk proyek gedung perkantoran komersial Kalla Group di Makassar.',
    imageAssetKey: 'project_nipah',
    customImage: '/assets/aistudio/image_7e2f6ce4.png',
  },
  {
    id: 'proj-casa-domaine',
    title: "Lyman's Casa Domaine Luxurious Apartment",
    titleId: 'Apartemen Mewah Casa Domaine — Lyman Group',
    category: 'Vertical Transportation',
    location: 'Jakarta',
    description:
      'High-specification residential vertical transportation installation serving luxury high-rise apartment towers.',
    descriptionId:
      'Instalasi transportasi vertikal residensial berspesifikasi tinggi untuk menara apartemen mewah bertingkat tinggi.',
    imageAssetKey: 'project_casa_domaine',
    customImage: '/assets/aistudio/image_e8cba9db.png',
  },
  {
    id: 'proj-valmet-boiler',
    title: "Valmet's Power Plant Boiler Area",
    titleId: 'Area Boiler Pembangkit Listrik Valmet',
    category: 'Vertical Transportation',
    location: 'Industrial Power Facility',
    description:
      'Heavy-duty industrial vertical lift engineering tailored for demanding power plant boiler area operational conditions.',
    descriptionId:
      'Rekayasa lift vertikal industri tugas berat yang disesuaikan untuk kondisi operasional area boiler pembangkit listrik.',
    imageAssetKey: 'project_valmet_boiler',
    customImage: '/assets/aistudio/image_e42876e8.png',
  },
  {
    id: 'proj-u-residence-3',
    title: 'U Residence 3 Karawaci (47 Floors)',
    titleId: 'U Residence 3 Karawaci (47 Lantai)',
    category: 'Vertical Transportation',
    location: 'Tangerang, Banten',
    scale: '47 Floors',
    description:
      'High-rise vertical transportation engineering and deployment for the 47-story U Residence 3 residential tower in Karawaci.',
    descriptionId:
      'Rekayasa dan implementasi sistem transportasi vertikal berkecepatan tinggi untuk menara residensial 47 lantai U Residence 3 di Karawaci.',
    imageAssetKey: 'project_u_residence_3',
    customImage: '/assets/aistudio/image_6cdf9b6c.png',
  },
  {
    id: 'proj-27-kem-tower',
    title: '27 KEM Tower',
    titleId: '27 KEM Tower Kemayoran',
    category: 'Vertical Transportation',
    location: 'Kemayoran, Jakarta',
    description:
      'Commercial building lift and vertical mobility infrastructure installation at 27 KEM Tower, Kemayoran.',
    descriptionId:
      'Instalasi infrastruktur lift dan mobilitas vertikal gedung komersial di 27 KEM Tower, Kemayoran.',
    imageAssetKey: 'project_27_kem_tower',
    customImage: '/assets/aistudio/image_f686ee1e.png',
  },
  {
    id: 'proj-district-8',
    title: "Agung Sedayu's District 8, Jakarta",
    titleId: 'District 8 — Agung Sedayu, Jakarta',
    category: 'Vertical Transportation',
    location: 'SCBD, Jakarta',
    description:
      "Vertical transportation engineering and high-rise elevator infrastructure for Agung Sedayu Group's integrated mixed-use District 8 development in Jakarta.",
    descriptionId:
      'Rekayasa transportasi vertikal dan infrastruktur elevator gedung bertingkat tinggi untuk kawasan terpadu District 8 milik Agung Sedayu Group di Jakarta.',
    imageAssetKey: 'project_district_8',
    customImage: '/assets/aistudio/image_9e6ab361.png',
  },
  {
    id: 'proj-lion-air-hangar-door',
    title: 'Hangar Door 17m Height, Lion Air Batam',
    titleId: 'Hangar Door Tinggi 17m, Lion Air Batam',
    category: 'Vertical Transportation',
    location: 'Batam, Kepulauan Riau',
    description:
      'Industrial wide-span aircraft hangar door engineering and site installation at Lion Air maintenance facility, Batam.',
    descriptionId:
      'Rekayasa dan instalasi pintu hanggar pesawat bentang lebar setinggi 17 meter di fasilitas perawatan Lion Air, Batam.',
    scale: '17m Height',
    imageAssetKey: 'project_lion_air_hangar_door',
    customImage: '/assets/aistudio/image_940a6c45.png',
  },
  {
    id: 'proj-factory-visit-china',
    title: 'Factory visit to an elevator equipment supplier in China',
    titleId: 'Kunjungan pabrik ke pemasok peralatan elevator di Tiongkok',
    category: 'Vertical Transportation',
    location: 'China',
    description:
      'Quality inspection and factory visit to an elevator equipment supplier facility, reviewing control panels, test tower, cabin interiors, and manufacturing lines.',
    descriptionId:
      'Kunjungan pabrik dan inspeksi kualitas ke fasilitas pemasok peralatan elevator di Tiongkok, meliputi peninjauan panel kontrol, menara uji, interior kabin, dan lini produksi.',
    imageAssetKey: 'project_factory_visit_china',
    customImage: '/assets/aistudio/image_1e7fb5b3.png',
  },
  {
    id: 'proj-air-minum-bumn',
    title:
      'Pengadaan Fasilitas Air Minum Sehat & Bersih PT Nueder x BUMN Sucofindo x BKI x Surveyor Indonesia',
    titleId:
      'Pengadaan Fasilitas Air Minum Sehat & Bersih PT Nueder x BUMN Sucofindo x BKI x Surveyor Indonesia',
    category: 'Water & Wastewater Treatment',
    location: 'SD Negeri Pamijahan 02, Bogor',
    description:
      'Procurement, installation, and handover of a healthy and clean drinking water facility in collaboration with BUMN IDSurvey (Sucofindo, PT Biro Klasifikasi Indonesia, and Surveyor Indonesia) at SD Negeri Pamijahan 02, Bogor.',
    descriptionId:
      'Pengadaan, instalasi, dan serah terima fasilitas air minum sehat dan layak minum hasil kolaborasi PT Nueder Indonesia bersama BUMN IDSurvey (Sucofindo, PT Biro Klasifikasi Indonesia, dan Surveyor Indonesia) di SD Negeri Pamijahan 02, Bogor.',
    imageAssetKey: 'project_air_minum_bumn',
    customImage: '/assets/aistudio/photo_2025-01-27_14-52-07_df18af06.jpg',
    gallery: [
      '/assets/aistudio/photo_2025-01-27_14-52-07_df18af06.jpg',
      '/assets/aistudio/WhatsApp_Image_2024-01-11_at_19.23.21_690b8620.jpeg',
      '/assets/aistudio/418948968_10220005506366631_4571754678027703319_n_369d036f.jpg',
      '/assets/aistudio/WhatsApp_Image_2024-01-11_at_20.54.09__1__6a9d7585.jpeg',
    ],
  },
  {
    id: 'proj-halal-water-assessment',
    title: 'Assessment Halal Water Technology',
    titleId: 'Assessment Halal Water Technology',
    category: 'Water & Wastewater Treatment',
    location: 'Hijrah Water Sdn Bhd, Malaysia',
    description:
      'Technical assessment and site visit to evaluate halal-certified water filtration and treatment technology at Hijrah Water Sdn Bhd.',
    descriptionId:
      'Asesmen teknis dan kunjungan lapangan untuk mengevaluasi teknologi filtrasi serta pengolahan air bersertifikat halal di Hijrah Water Sdn Bhd.',
    imageAssetKey: 'project_halal_water_assessment',
    customImage: '/assets/aistudio/image_2b4c7d82.png',
  },
  {
    id: 'proj-ybm-leveluk-super',
    title: 'Pengadaan Water Ionizer Leveluk Super di Yayasan Baitul Maal Tangsel',
    titleId: 'Pengadaan Water Ionizer Leveluk Super di Yayasan Baitul Maal Tangsel',
    category: 'Water & Wastewater Treatment',
    location: 'Tangerang Selatan, Banten',
    description:
      'Procurement, installation, and commissioning of an Enagic LeveLuk Super 501 water ionizer system at Yayasan Baitul Maal, Tangerang Selatan.',
    descriptionId:
      'Pengadaan, instalasi, dan komisioning unit mesin ionisasi air Enagic LeveLuk Super 501 di Yayasan Baitul Maal, Tangerang Selatan.',
    scale: 'LeveLuk Super 501',
    imageAssetKey: 'project_ybm_leveluk_super',
    customImage: '/assets/aistudio/photo_2025-01-07_14-06-51_a5631b9a.jpg',
  },
  {
    id: 'proj-rs-siti-hawa-leveluk-super',
    title: 'Pengadaan Water Ionizer Leveluk Super di RS Siti Hawa Padang',
    titleId: 'Pengadaan Water Ionizer Leveluk Super di RS Siti Hawa Padang',
    category: 'Water & Wastewater Treatment',
    location: 'Padang, Sumatera Barat',
    description:
      'Procurement, installation, and handover of an Enagic LeveLuk Super 501 water ionizer system at RS Siti Hawa, Padang.',
    descriptionId:
      'Pengadaan, instalasi, dan serah terima unit mesin ionisasi air Enagic LeveLuk Super 501 di RS Siti Hawa, Padang.',
    scale: 'LeveLuk Super 501',
    imageAssetKey: 'project_rs_siti_hawa_leveluk_super',
    customImage: '/assets/aistudio/WhatsApp_Image_2022-06-06_at_1.11.26_PM_0b762b4c.jpeg',
  },
];

export const CLIENTS: ClientItem[] = [
  { id: 'kpk-ri', name: 'KPK RI', sector: 'Government Institution', sectorId: 'Lembaga Negara', imageAssetKey: 'client_kpk_ri' },
  { id: 'ui', name: 'Universitas Indonesia', sector: 'Higher Education', sectorId: 'Pendidikan Tinggi', imageAssetKey: 'client_ui' },
  { id: 'untar', name: 'Universitas Tarumanagara', sector: 'Higher Education', sectorId: 'Pendidikan Tinggi', imageAssetKey: 'client_untar' },
  { id: 'untan', name: 'Universitas Tanjungpura', sector: 'Higher Education', sectorId: 'Pendidikan Tinggi', imageAssetKey: 'client_untan' },
  { id: 'untad', name: 'Universitas Tadulako', sector: 'Higher Education', sectorId: 'Pendidikan Tinggi', imageAssetKey: 'client_untad' },
  { id: 'krakatau-steel', name: 'Krakatau Steel', sector: 'Heavy Industry & Steel', sectorId: 'Industri Berat & Baja', imageAssetKey: 'client_krakatau_steel' },
  { id: 'lion-air-batam', name: 'Lion Air Batam', sector: 'Aviation & Hangar Infrastructure', sectorId: 'Aviasi & Infrastruktur Hanggar', imageAssetKey: 'client_lion_air_batam' },
  { id: 'sucofindo', name: 'Sucofindo', sector: 'Inspection, Testing & Certification', sectorId: 'Inspeksi, Pengujian & Sertifikasi', imageAssetKey: 'client_sucofindo' },
  { id: 'surveyor-indonesia', name: 'Surveyor Indonesia', sector: 'Independent Assurance & Survey', sectorId: 'Jasa Survei & Penjaminan Independen', imageAssetKey: 'client_surveyor_indonesia' },
  { id: 'pt-bki', name: 'PT Biro Klasifikasi Indonesia (BKI)', sector: 'National Classification Society', sectorId: 'Badan Klasifikasi Nasional', imageAssetKey: 'client_pt_bki' },
  { id: 'rs-siti-hawa', name: 'RS Siti Hawa', sector: 'Healthcare & Hospital Facility', sectorId: 'Kesehatan & Fasilitas Rumah Sakit', imageAssetKey: 'client_rs_siti_hawa' },
  { id: 'yayasan-baitul-maal', name: 'Yayasan Baitul Maal', sector: 'Social & Philanthropic Foundation', sectorId: 'Yayasan Sosial & Filantropi', imageAssetKey: 'client_yayasan_baitul_maal' },
  { id: 'klinik-elon-abdul-ghani', name: 'Klinik Elon Abdul Ghani', sector: 'Healthcare Clinic', sectorId: 'Klinik Kesehatan', imageAssetKey: 'client_klinik_elon_abdul_ghani' },
  { id: 'rsud-alkadrie', name: 'RSUD Sultan Syarif Mohamad Alkadrie', sector: 'Regional Public Hospital — Pontianak', sectorId: 'RSUD Kota Pontianak', imageAssetKey: 'client_rsud_alkadrie' },
  { id: 'rsud-abdul-moeloek', name: 'RSUD Dr. H. Abdul Moeloek', sector: 'Provincial Public Hospital — Lampung', sectorId: 'RSUD Provinsi Lampung', imageAssetKey: 'client_rsud_abdul_moeloek' },
];

export const GLOBAL_PARTNERSHIPS: PartnershipItem[] = [
  {
    id: 'enagic',
    name: 'Enagic',
    country: 'Japan',
    countryId: 'Jepang',
    focus: 'Authorized Water Ionization & Filtration Systems',
    focusId: 'Distributor Resmi Sistem Ionisasi & Filtrasi Air',
    description:
      'Official distribution partnership with Japanese manufacturer Enagic delivering high-grade water ionization devices and filtration solutions for commercial and institutional clients.',
    descriptionId:
      'Kemitraan distribusi resmi bersama produsen Jepang Enagic dalam menghadirkan perangkat ionisasi air dan solusi filtrasi bermutu tinggi untuk klien komersial dan institusional.',
    highlights: [
      'Official distributor for Enagic Leveluk K8 & Super 501 systems',
      'Japanese electrolysis engineering & quality standards',
      'Authorized technical support, spare parts & maintenance',
    ],
    highlightsId: [
      'Distributor resmi sistem Enagic Leveluk K8 & Super 501',
      'Standar mutu & rekayasa elektrolisis Jepang',
      'Dukungan teknis resmi, suku cadang & pemeliharaan',
    ],
    logoAssetKey: 'partner_enagic_logo',
    certificateAssetKey: 'partner_enagic_cert',
    visitAssetKey: 'partner_enagic_visit',
  },
  {
    id: 'shandong-huali',
    name: 'Shandong Huali Electromechanical Co.Ltd',
    country: 'China',
    countryId: 'Tiongkok',
    focus: 'Diesel Generator Sets & Electromechanical Power Systems',
    focusId: 'Diesel Generator Set & Sistem Daya Elektromekanikal',
    description:
      'Strategic supply and engineering collaboration with Shandong Huali Electromechanical Co., Ltd. for industrial diesel generator sets and heavy-duty power generation units.',
    descriptionId:
      'Kolaborasi pasokan strategis dan rekayasa bersama Shandong Huali Electromechanical Co., Ltd. untuk unit diesel generator set industri dan sistem pembangkit daya tugas berat.',
    highlights: [
      'Industrial diesel generator set (genset) procurement & integration',
      'Tested electromechanical reliability for commercial & industrial backup power',
      'Technical commissioning & spare parts availability',
    ],
    highlightsId: [
      'Pengadaan & integrasi diesel generator set industri',
      'Keandalan elektromekanikal teruji untuk daya cadangan komersial & industri',
      'Komisioning teknis & ketersediaan suku cadang',
    ],
    logoAssetKey: 'partner_huali_logo',
    certificateAssetKey: 'partner_huali_cert',
    visitAssetKey: 'partner_huali_visit',
  },
  {
    id: 'delfar',
    name: 'Delfar',
    country: 'International Partner',
    countryId: 'Mitra Internasional',
    focus: 'Passenger Elevators & Vertical Transportation Systems',
    focusId: 'Elevator Penumpang & Sistem Transportasi Vertikal',
    description:
      'Technical partnership with Delfar Elevator providing passenger lifts, freight elevators, and escalators engineered for commercial buildings and residential towers.',
    descriptionId:
      'Kemitraan teknis bersama Delfar Elevator dalam menyediakan lift penumpang, lift barang, dan eskalator untuk gedung komersial serta menara residensial.',
    highlights: [
      'Machine-room & MRL passenger elevator engineering',
      'Commercial escalators and vertical mobility integration',
      'Full installation, testing & preventive maintenance support',
    ],
    highlightsId: [
      'Rekayasa elevator penumpang dengan ruang mesin maupun MRL',
      'Eskalator komersial dan integrasi mobilitas vertikal',
      'Dukungan instalasi lengkap, pengujian & pemeliharaan preventif',
    ],
    logoAssetKey: 'partner_delfar_logo',
    certificateAssetKey: 'partner_delfar_cert',
    visitAssetKey: 'partner_delfar_visit',
  },
  {
    id: 'fuji',
    name: 'Fuji',
    country: 'Global Partner',
    countryId: 'Mitra Global',
    focus: 'Precision Elevator & Escalator Engineering',
    focusId: 'Rekayasa Presisi Elevator & Eskalator',
    description:
      'Collaboration with Fuji vertical transportation systems delivering high-efficiency elevators, escalators, and control drive solutions across high-rise developments.',
    descriptionId:
      'Kolaborasi sistem transportasi vertikal Fuji yang menghadirkan elevator berefisiensi tinggi, eskalator, dan solusi penggerak kontrol untuk gedung bertingkat tinggi.',
    highlights: [
      'High-speed and high-rise vertical mobility systems',
      'Regenerative VVVF drive efficiency and ride comfort',
      'Comprehensive technical coordination & spare parts supply',
    ],
    highlightsId: [
      'Sistem mobilitas vertikal berkecepatan tinggi untuk gedung bertingkat',
      'Efisiensi penggerak VVVF regeneratif dan kenyamanan berkendara',
      'Koordinasi teknis menyeluruh & pasokan suku cadang',
    ],
    logoAssetKey: 'partner_fuji_logo',
    certificateAssetKey: 'partner_fuji_cert',
    visitAssetKey: 'partner_fuji_visit',
  },
];

export const INTERNATIONAL_TIMELINE: TimelineEvent[] = [
  {
    id: 'kone-kunshan-2013',
    year: '2013',
    title: 'KONE Product Launching',
    titleId: 'Peluncuran Produk KONE',
    location: 'Kunshan, China',
    region: 'East Asia',
    partner: 'KONE',
    description:
      'Participated in KONE’s regional product launching in Kunshan, aligning next-generation elevator engineering specifications with Indonesian high-rise building requirements.',
    descriptionId:
      'Berpartisipasi dalam peluncuran produk regional KONE di Kunshan untuk menyelaraskan spesifikasi rekayasa elevator generasi baru dengan kebutuhan gedung bertingkat di Indonesia.',
    coordinates: { x: 76, y: 38 },
  },
  {
    id: 'kone-factory-2013',
    year: '2013',
    title: 'KONE Factory Visits',
    titleId: 'Kunjungan Pabrik KONE',
    location: 'Kunshan, China',
    region: 'East Asia',
    partner: 'KONE',
    description:
      'Comprehensive manufacturing line inspection, quality assurance verification, and engineering briefings at KONE production facilities.',
    descriptionId:
      'Inspeksi lini manufaktur menyeluruh, verifikasi penjaminan mutu, dan pengarahan teknis di fasilitas produksi KONE.',
    coordinates: { x: 78, y: 40 },
  },
  {
    id: 'ssdp-singapore-2013',
    year: '2013',
    title: 'SSDP KONE Training',
    titleId: 'Pelatihan SSDP KONE',
    location: 'Singapore',
    region: 'Southeast Asia',
    partner: 'KONE',
    description:
      'Completed specialized technical training and certification workshops in Singapore focused on vertical transportation installation methodology and safety.',
    descriptionId:
      'Menyelesaikan pelatihan teknis khusus dan lokakarya sertifikasi di Singapura yang berfokus pada metodologi instalasi dan keselamatan transportasi vertikal.',
    coordinates: { x: 72, y: 58 },
  },
  {
    id: 'valmet-chennai-2014',
    year: '2014',
    title: 'Valmet Technical Meeting',
    titleId: 'Pertemuan Teknis Valmet',
    location: 'Chennai, India',
    region: 'South Asia',
    partner: 'Valmet',
    description:
      'Cross-border technical engineering coordination with Valmet teams in Chennai for industrial power plant boiler area vertical lift integration.',
    descriptionId:
      'Koordinasi rekayasa teknis lintas negara bersama tim Valmet di Chennai untuk integrasi lift vertikal area boiler pembangkit listrik industri.',
    coordinates: { x: 63, y: 49 },
  },
  {
    id: 'otis-annual-asean',
    year: 'Annual Series',
    yearId: 'Seri Tahunan',
    title: 'OTIS Annual Meetings',
    titleId: 'Pertemuan Tahunan OTIS',
    location: 'Thailand, Philippines & Singapore',
    region: 'Southeast Asia',
    partner: 'OTIS',
    description:
      'Ongoing regional executive and technical alignment across Southeast Asia—representing Indonesian infrastructure projects in Thailand, the Philippines, and Singapore.',
    descriptionId:
      'Penyelarasan eksekutif dan teknis regional berkelanjutan di Asia Tenggara—mewakili proyek infrastruktur Indonesia di Thailand, Filipina, dan Singapura.',
    coordinates: { x: 74, y: 52 },
  },
  {
    id: 'otis-china-visits',
    year: 'Customer Program',
    yearId: 'Program Klien',
    title: 'OTIS Customer Factory Visits',
    titleId: 'Kunjungan Pabrik Klien OTIS',
    location: 'China',
    region: 'East Asia',
    partner: 'OTIS',
    description:
      'Hosted and accompanied Indonesian enterprise clients on technical factory visits in China to review elevator manufacturing, testing towers, and quality systems.',
    descriptionId:
      'Mendampingi klien korporasi Indonesia dalam kunjungan teknis pabrik di Tiongkok untuk meninjau manufaktur elevator, menara uji, dan sistem kualitas.',
    coordinates: { x: 75, y: 36 },
  },
];

export const INITIAL_DOCUMENTATION: DocumentationItem[] = [
  {
    id: 'doc-project-site',
    title: 'Industrial Facility & Process Plant Execution',
    titleId: 'Eksekusi Fasilitas Industri & Pabrik Proses',
    category: 'Project Documentation',
    location: 'Cikarang & Surabaya',
    caption:
      'Field documentation slot for PT Nueder Indonesia WWTP, Reverse Osmosis, and industrial plant construction milestones.',
    captionId:
      'Slot dokumentasi lapangan untuk proyek WWTP, Reverse Osmosis, dan konstruksi fasilitas industri PT Nueder Indonesia.',
    imageAssetKey: 'doc_project_1',
  },
  {
    id: 'doc-factory-visit',
    title: 'International Manufacturing & Quality Audits',
    titleId: 'Audit Mutu & Kunjungan Manufaktur Internasional',
    category: 'Factory Visits',
    location: 'Kunshan & China Facilities',
    caption:
      'Documentation of factory inspection visits with global vertical transportation and industrial door principals.',
    captionId:
      'Dokumentasi kunjungan inspeksi pabrik bersama prinsipal transportasi vertikal dan pintu industri global.',
    imageAssetKey: 'doc_factory_1',
  },
  {
    id: 'doc-intl-meeting',
    title: 'Regional Technical & Executive Conferences',
    titleId: 'Konferensi Teknis & Eksekutif Regional',
    category: 'International Meetings',
    location: 'Singapore, Thailand, Philippines & India',
    caption:
      'Engineering review sessions and annual regional meetings across Asia-Pacific partner hubs.',
    captionId:
      'Sesi peninjauan rekayasa dan pertemuan tahunan regional di berbagai pusat mitra Asia-Pasifik.',
    imageAssetKey: 'doc_meeting_1',
  },
  {
    id: 'doc-engineering',
    title: 'Value Engineering & MEP Design Review',
    titleId: 'Tinjauan Desain MEP & Value Engineering',
    category: 'Engineering Activities',
    location: 'Jakarta Engineering Office',
    caption:
      'Multidisciplinary engineering planning, cost estimation, and CAD/system integration review.',
    captionId:
      'Perencanaan rekayasa multidisiplin, estimasi biaya, serta tinjauan integrasi sistem dan CAD.',
    imageAssetKey: 'doc_engineering_1',
  },
  {
    id: 'doc-site-inspection',
    title: 'Commissioning & Site Acceptance Inspection',
    titleId: 'Inspeksi Komisioning & Uji Terima Lapangan',
    category: 'Site Inspection',
    location: 'Nationwide Project Sites',
    caption:
      'On-site testing, solar installation acceptance, and MEP commissioning verification.',
    captionId:
      'Pengujian di lokasi, uji terima instalasi tenaga surya, dan verifikasi komisioning MEP.',
    imageAssetKey: 'doc_inspection_1',
  },
  {
    id: 'doc-partnership',
    title: 'Global Principal & Client Collaboration',
    titleId: 'Kolaborasi Prinsipal Global & Klien',
    category: 'Partnership Activities',
    location: 'Jakarta & United Kingdom',
    caption:
      'Partnership signing, technical transfer sessions, and client delegation programs.',
    captionId:
      'Penandatanganan kemitraan, sesi transfer teknologi, dan program delegasi klien.',
    imageAssetKey: 'doc_partnership_1',
  },
];

export const LEGALITY_DOCUMENTS: LegalityDocument[] = [
  {
    id: 'legal-deed',
    title: 'Ministerial Approval of Deed of Establishment',
    titleId: 'Pengesahan Akta Pendirian PT (Kemenkumham)',
    referenceNote: 'No. C-25098 HT.01.01.TH.2004 · Deed No. 9 (14 Nov 2003)',
    referenceNoteId: 'No. C-25098 HT.01.01.TH.2004 · Akta No. 9 (14 Nov 2003)',
    pageSource: 'SK Kemenkumham',
    category: 'Corporate Deed',
    categoryId: 'Akta & Pengesahan',
    assetKey: 'legality_doc_1',
    pdfAssetKey: 'legality_pdf_1',
    defaultImage: '/assets/aistudio/image_6d9282c0.png',
  },
  {
    id: 'legal-berita-negara',
    title: 'State Gazette Supplement (Berita Negara RI)',
    titleId: 'Tambahan Berita Negara Republik Indonesia',
    referenceNote: 'TBN-RI No. 8 (28 Jan 2005) · Reg. No. 993',
    referenceNoteId: 'TBN-RI No. 8 (28 Jan 2005) · No. 993',
    pageSource: 'TBN-RI 2005',
    category: 'State Gazette',
    categoryId: 'Berita Negara RI',
    assetKey: 'legality_doc_4',
    pdfAssetKey: 'legality_pdf_4',
    defaultImage: '/assets/aistudio/image_8eafd446.png',
  },
  {
    id: 'legal-nib',
    title: 'Business Identification Number (NIB)',
    titleId: 'Nomor Induk Berusaha (NIB)',
    referenceNote: 'NIB: 2007230069175 · Issued 20 July 2023',
    referenceNoteId: 'NIB: 2007230069175 · Terbit 20 Juli 2023',
    pageSource: 'OSS NIB',
    category: 'Business Registration',
    categoryId: 'Perizinan Usaha',
    assetKey: 'legality_doc_2',
    pdfAssetKey: 'legality_pdf_2',
    defaultImage: '/assets/aistudio/NIB_PT_Nueder_page-0001_b4a2c965.jpg',
  },
  {
    id: 'legal-nib-lampiran',
    title: 'NIB Attachment — Risk-Based Business Licensing',
    titleId: 'Lampiran NIB — Perizinan Berusaha Berbasis Risiko',
    referenceNote: 'KBLI 41012 · Office Building Construction',
    referenceNoteId: 'KBLI 41012 · Konstruksi Gedung Perkantoran',
    pageSource: 'KBLI 41012',
    category: 'Business Licensing',
    categoryId: 'Lampiran NIB',
    assetKey: 'legality_doc_5',
    pdfAssetKey: 'legality_pdf_5',
    defaultImage: '/assets/aistudio/image_0b67d0f9.png',
  },
  {
    id: 'legal-siup',
    title: 'Large-Scale Trading Business License (SIUP-Besar)',
    titleId: 'Surat Izin Usaha Perdagangan (SIUP-Besar)',
    referenceNote: 'No. 0493/1.824.51 · Issued 3 March 2004',
    referenceNoteId: 'No. 0493/1.824.51 · Terbit 3 Maret 2004',
    pageSource: 'SIUP-Besar',
    category: 'Trading License',
    categoryId: 'Izin Perdagangan',
    assetKey: 'legality_doc_6',
    pdfAssetKey: 'legality_pdf_6',
    defaultImage: '/assets/aistudio/image_ab3ca439.png',
  },
  {
    id: 'legal-domisili',
    title: 'Certificate of Corporate Domicile',
    titleId: 'Surat Keterangan Domisili Perusahaan',
    referenceNote: 'No. Ref. 00015/DLG/VO/II/23 · Wisma GKBI 39th Floor',
    referenceNoteId: 'No. Ref. 00015/DLG/VO/II/23 · Wisma GKBI Lt. 39',
    pageSource: 'Domisili 2023',
    category: 'Domicile Record',
    categoryId: 'Domisili Perusahaan',
    assetKey: 'legality_doc_7',
    pdfAssetKey: 'legality_pdf_7',
    defaultImage: '/assets/aistudio/image_cc24d13a.png',
  },
  {
    id: 'legal-npwp',
    title: 'Taxpayer Identification Number (NPWP)',
    titleId: 'Nomor Pokok Wajib Pajak (NPWP)',
    referenceNote: '02.355.727.5-077.000 · KPP Pratama Jakarta Tanah Abang Tiga',
    referenceNoteId: '02.355.727.5-077.000 · KPP Pratama Jakarta Tanah Abang Tiga',
    pageSource: 'NPWP DJP',
    category: 'Tax Registration',
    categoryId: 'Registrasi Pajak',
    assetKey: 'legality_doc_3',
    pdfAssetKey: 'legality_pdf_3',
    defaultImage: '/assets/aistudio/7._NPWP_c304fa2c.jpeg',
  },
  {
    id: 'legal-bpjs',
    title: 'BPJS Ketenagakerjaan Participation Certificate',
    titleId: 'Sertifikat Kepesertaan BPJS Ketenagakerjaan',
    referenceNote: 'No. 160000000110592 · NPP 16089730 (12 Aug 2016)',
    referenceNoteId: 'No. 160000000110592 · NPP 16089730 (12 Agt 2016)',
    pageSource: 'BPJS TK',
    category: 'Employment Compliance',
    categoryId: 'Kepatuhan Ketenagakerjaan',
    assetKey: 'legality_doc_8',
    pdfAssetKey: 'legality_pdf_8',
    defaultImage: '/assets/aistudio/image_e99f82c8.png',
  },
];

export const MEDIA_SLOTS: MediaSlotDefinition[] = [
  { key: 'brand_logo_official', label: 'Official Nueder Company Logo (PNG/SVG)', group: 'Brand Identity' },
  { key: 'office_building_photo', label: 'Jakarta Headquarters Photo (Wisma GKBI)', group: 'Brand Identity' },
  { key: 'business_general_trading', label: 'Business Unit 03 — General Trading & Technology Photo', group: 'Core Business' },
  { key: 'business_enagic_distributor', label: 'Business Unit 04 — Enagic Official Distributor Photo', group: 'Core Business' },
  { key: 'partner_enagic_logo', label: 'Enagic Official Logo', group: 'Global Partnership' },
  { key: 'partner_enagic_cert', label: 'Enagic Partnership Certificate', group: 'Global Partnership' },
  { key: 'partner_enagic_visit', label: 'Enagic Collaboration Photo', group: 'Global Partnership' },
  { key: 'partner_huali_logo', label: 'Shandong Huali Electromechanical Co.Ltd Logo', group: 'Global Partnership' },
  { key: 'partner_huali_cert', label: 'Shandong Huali Partnership Certificate', group: 'Global Partnership' },
  { key: 'partner_huali_visit', label: 'Shandong Huali Factory / Technical Photo', group: 'Global Partnership' },
  { key: 'partner_delfar_logo', label: 'Delfar Official Logo', group: 'Global Partnership' },
  { key: 'partner_delfar_cert', label: 'Delfar Partnership Certificate', group: 'Global Partnership' },
  { key: 'partner_delfar_visit', label: 'Delfar Factory / Technical Photo', group: 'Global Partnership' },
  { key: 'partner_fuji_logo', label: 'Fuji Official Logo', group: 'Global Partnership' },
  { key: 'partner_fuji_cert', label: 'Fuji Partnership Certificate', group: 'Global Partnership' },
  { key: 'partner_fuji_visit', label: 'Fuji Factory / Technical Photo', group: 'Global Partnership' },
  { key: 'legality_doc_1', label: 'SK Kemenkumham — Akta Pendirian', group: 'Company Legality', acceptsPdf: true },
  { key: 'legality_doc_4', label: 'Tambahan Berita Negara RI (2005)', group: 'Company Legality', acceptsPdf: true },
  { key: 'legality_doc_2', label: 'NIB (Nomor Induk Berusaha)', group: 'Company Legality', acceptsPdf: true },
  { key: 'legality_doc_5', label: 'Lampiran NIB (KBLI 41012)', group: 'Company Legality', acceptsPdf: true },
  { key: 'legality_doc_6', label: 'SIUP-Besar (2004)', group: 'Company Legality', acceptsPdf: true },
  { key: 'legality_doc_7', label: 'Surat Keterangan Domisili (2023)', group: 'Company Legality', acceptsPdf: true },
  { key: 'legality_doc_3', label: 'NPWP PT Nueder Indonesia', group: 'Company Legality', acceptsPdf: true },
  { key: 'legality_doc_8', label: 'Sertifikat BPJS Ketenagakerjaan', group: 'Company Legality', acceptsPdf: true },
];
